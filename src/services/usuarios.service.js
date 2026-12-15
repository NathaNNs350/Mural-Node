// src/services/usuarios.service.js
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const config = require("../config")
const repositorio = require("../repositories/usuarios.repository")
const postsRepositorio = require("../repositories/posts.repository")
const db = require("../infra/database")
const { badRequest, naoAutenticado, proibido, naoEncontrado, conflito } = require("./estado")

const CUSTO_HASH = 10
const PAPEIS_VALIDOS = ["leitor", "autor", "moderador"]

module.exports = {
  async index() {
    return repositorio.index()
  },

  async show(id) {
    const usuario = await repositorio.show(id)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")
    return usuario
  },

  async registrar(dados) {
    const { nome, email, senha } = dados

    if (!nome || nome.trim().length < 2) {
      throw badRequest("Nome é obrigatório e deve ter ao menos 2 caracteres")
    }
    if (!email || !email.includes("@")) {
      throw badRequest("E-mail inválido")
    }
    if (!senha || senha.length < 8) {
      throw badRequest("A senha deve ter ao menos 8 caracteres")
    }

    const emailLimpo = email.trim().toLowerCase()
    const existente = await repositorio.buscarPorEmail(emailLimpo)
    if (existente) {
      throw conflito("E-mail já cadastrado")
    }

    const senha_hash = await bcrypt.hash(senha, CUSTO_HASH)

    return repositorio.create({
      nome: nome.trim(),
      email: emailLimpo,
      senha_hash,
      papel: "leitor"
    })
  },

  async entrar(dados) {
    const { email, senha } = dados
    if (!email || !senha) {
      throw naoAutenticado("E-mail ou senha inválidos")
    }

    const usuario = await repositorio.buscarPorEmail(email.trim().toLowerCase())
    if (!usuario || !usuario.senha_hash) {
      throw naoAutenticado("E-mail ou senha inválidos")
    }

    const senhaConfere = await bcrypt.compare(senha, usuario.senha_hash)
    if (!senhaConfere) {
      throw naoAutenticado("E-mail ou senha inválidos")
    }

    return {
      token: gerarToken(usuario),
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        papel: usuario.papel
      }
    }
  },

  async alterarPapel(idAlvo, novoPapel, usuarioLogado) {
    if (!PAPEIS_VALIDOS.includes(novoPapel)) {
      throw badRequest("Papel inválido")
    }
    if (idAlvo === usuarioLogado.id) {
      throw proibido("Você não pode alterar o próprio papel")
    }

    const usuario = await repositorio.show(idAlvo)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")

    return repositorio.update(idAlvo, { papel: novoPapel })
  },

  async update(id, dados) {
    const usuario = await repositorio.show(id)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")

    const atualizacao = {}
    if (dados.nome !== undefined) {
      if (!dados.nome || dados.nome.trim().length < 2) {
        throw badRequest("Nome é obrigatório")
      }
      atualizacao.nome = dados.nome.trim()
    }

    if (dados.email !== undefined) {
      if (!dados.email || !dados.email.includes("@")) {
        throw badRequest("E-mail inválido")
      }
      const emailLimpo = dados.email.trim().toLowerCase()
      const existente = await repositorio.buscarPorEmail(emailLimpo)
      if (existente && existente.id !== id) {
        throw conflito("E-mail já cadastrado")
      }
      atualizacao.email = emailLimpo
    }

    return repositorio.update(id, atualizacao)
  },

  async delete(id) {
    const usuario = await repositorio.show(id)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")

    const totalPosts = await db("posts").where({ autor_id: id }).count("id as total").first()
    const totalComentarios = await db("comentarios").where({ usuario_id: id }).count("id as total").first()

    if ((totalPosts && Number(totalPosts.total) > 0) || (totalComentarios && Number(totalComentarios.total) > 0)) {
      throw conflito("Não é possível remover um usuário que possui posts ou comentários")
    }

    return repositorio.delete(id)
  },

  async listarPostsDoUsuario(idAlvo, usuarioLogado) {
    const usuario = await repositorio.show(idAlvo)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")

    const podeVerRascunhos = usuarioLogado.papel === "moderador" || usuarioLogado.id === idAlvo
    const filtros = { autorId: idAlvo }
    if (!podeVerRascunhos) {
      filtros.publicado = true
    }

    return postsRepositorio.index(filtros)
  },

  async listarComentariosDoUsuario(idAlvo) {
    const usuario = await repositorio.show(idAlvo)
    if (!usuario) throw naoEncontrado("Usuário não encontrado")

    return db("comentarios").where({ usuario_id: idAlvo }).orderBy("criado_em", "desc")
  }
}

function gerarToken(usuario) {
  return jwt.sign(
    { sub: String(usuario.id), papel: usuario.papel },
    config.jwtSegredo,
    { expiresIn: config.jwtExpiracao }
  )
}