// src/services/posts.service.js
const repositorio = require("../repositories/posts.repository")
const comentariosRepository = require("../repositories/comentarios.repository")
const db = require("../infra/database")
const { badRequest, proibido, naoEncontrado, conflito } = require("./estado")

module.exports = {
  async index(filtros = {}) {
    const novosFiltros = {
      ...filtros,
      publicado: filtros.publicado !== undefined ? filtros.publicado : true
    }
    const posts = await repositorio.index(novosFiltros)
    return posts.map(formatarPost)
  },

  async rascunhos(filtros = {}, usuarioLogado) {
    const queryFiltros = { ...filtros, publicado: false }
    if (usuarioLogado.papel === "autor") {
      queryFiltros.autorId = usuarioLogado.id
    }
    const posts = await repositorio.index(queryFiltros)
    return posts.map(formatarPost)
  },

  async show(id, usuarioLogado = null) {
    const post = await repositorio.show(id)
    if (!post) throw naoEncontrado("Post não encontrado")

    if (!post.publicado) {
      if (!usuarioLogado) {
        throw proibido("Sem permissão para visualizar este rascunho")
      }
      const ehDono = post.autor_id === usuarioLogado.id
      const ehModerador = usuarioLogado.papel === "moderador"
      if (!ehDono && !ehModerador) {
        throw proibido("Sem permissão para visualizar este rascunho")
      }
    }

    return formatarPost(post)
  },

  async create(dados, usuarioLogado) {
    await validar(dados)

    const postCriado = await repositorio.create({
      titulo: dados.titulo.trim(),
      conteudo: dados.conteudo.trim(),
      autor_id: usuarioLogado.id,
      categoria_id: dados.categoria_id,
      publicado: false
    })

    return formatarPost(postCriado)
  },

  async update(id, dados, usuarioLogado) {
    const postExistente = await repositorio.show(id)
    if (!postExistente) throw naoEncontrado("Post não encontrado")

    verificarPossePost(postExistente, usuarioLogado)
    await validar(dados, true)

    const dadosAtualizacao = {}
    if (dados.titulo !== undefined) dadosAtualizacao.titulo = dados.titulo.trim()
    if (dados.conteudo !== undefined) dadosAtualizacao.conteudo = dados.conteudo.trim()
    if (dados.categoria_id !== undefined) dadosAtualizacao.categoria_id = dados.categoria_id

    const postAtualizado = await repositorio.update(id, dadosAtualizacao)
    return formatarPost(postAtualizado)
  },

  async alterarPublicacao(id, publicado, usuarioLogado) {
    const post = await repositorio.show(id)
    if (!post) throw naoEncontrado("Post não encontrado")

    verificarPossePost(post, usuarioLogado)

    if (typeof publicado !== "boolean") {
      throw badRequest("O campo 'publicado' deve ser um booleano (true ou false)")
    }

    const postAtualizado = await repositorio.update(id, { publicado })
    return formatarPost(postAtualizado)
  },

  async delete(id, usuarioLogado) {
    const post = await repositorio.show(id)
    if (!post) throw naoEncontrado("Post não encontrado")

    verificarPossePost(post, usuarioLogado)

    await db("comentarios").where({ post_id: id }).del()
    return repositorio.delete(id)
  },

  async listarComentarios(postId) {
    const post = await repositorio.show(postId)
    if (!post) throw naoEncontrado("Post não encontrado")

    const comentarios = await comentariosRepository.listarPorPost(postId)
    return comentarios.map(formatarComentario)
  },

  async criarComentario(postId, dados, usuarioLogado) {
    const { texto } = dados

    const post = await repositorio.show(postId)
    if (!post) throw naoEncontrado("Post não encontrado")

    if (!post.publicado) {
      throw conflito("Não é possível comentar em um post que ainda é rascunho")
    }

    if (!texto || texto.trim().length < 3) {
      throw badRequest("O texto do comentário precisa ter no mínimo 3 caracteres")
    }

    const novoComentario = await comentariosRepository.create({
      texto: texto.trim(),
      post_id: postId,
      usuario_id: usuarioLogado.id
    })

    return formatarComentario(novoComentario)
  }
}

function verificarPossePost(post, usuarioLogado) {
  const ehModerador = usuarioLogado.papel === "moderador"
  const ehDono = post.autor_id === usuarioLogado.id
  if (!ehModerador && !ehDono) {
    throw proibido("Sem permissão para alterar ou remover este post")
  }
}

function formatarPost(post) {
  if (!post) return null
  return {
    id: post.id,
    titulo: post.titulo,
    conteudo: post.conteudo,
    publicado: Boolean(post.publicado),
    criadoEm: post.criadoEm,
    autor: {
      id: post.autor_id,
      nome: post.autor_nome
    },
    categoria: {
      id: post.categoria_id,
      nome: post.categoria_nome
    },
    totalComentarios: Number(post.totalComentarios || 0)
  }
}

function formatarComentario(comentario) {
  if (!comentario) return null
  return {
    id: comentario.id,
    texto: comentario.texto,
    criadoEm: comentario.criadoEm,
    autor: {
      id: comentario.usuario_id,
      nome: comentario.usuario_nome
    }
  }
}

async function validar(dados, isUpdate = false) {
  const { titulo, conteudo, categoria_id } = dados

  if (!isUpdate || titulo !== undefined) {
    if (!titulo || titulo.trim().length < 5) {
      throw badRequest("O título é obrigatório e deve ter no mínimo 5 caracteres")
    }
  }

  if (!isUpdate || conteudo !== undefined) {
    if (!conteudo || conteudo.trim().length < 20) {
      throw badRequest("O conteúdo é obrigatório e deve ter no mínimo 20 caracteres")
    }
  }

  if (!isUpdate || categoria_id !== undefined) {
    if (!categoria_id) {
      throw badRequest("O categoria_id é obrigatório")
    }
    const categoria = await db("categorias").where({ id: categoria_id }).first()
    if (!categoria) {
      throw badRequest("Categoria informada não existe")
    }
  }
}