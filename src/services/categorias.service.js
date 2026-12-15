// src/services/categorias.service.js
const repositorio = require("../repositories/categorias.repository")
const { badRequest, naoEncontrado, conflito } = require("../services/estado")

module.exports = {
  async index(filtros) {
    return repositorio.index(filtros)
  },

  async show(id) {
    const categoria = await repositorio.show(id)
    if (!categoria) {
      throw naoEncontrado("Categoria não encontrada")
    }
    return categoria
  },

  async create(dados) {
    await validar(dados)
    return repositorio.create({ nome: dados.nome.trim() })
  },

  async update(id, dados) {
    const categoria = await repositorio.show(id)
    if (!categoria) {
      throw naoEncontrado("Categoria não encontrada")
    }
    await validar(dados)
    return repositorio.update(id, { nome: dados.nome.trim() })
  },

  async delete(id) {
    const categoria = await repositorio.show(id)
    if (!categoria) {
      throw naoEncontrado("Categoria não encontrada")
    }

    const contagem = await repositorio.contarPosts(id)
    if (Number(contagem) > 0) {
      throw conflito("Não é possível remover uma categoria que possui posts vinculados")
    }

    return repositorio.delete(id)
  }
}

async function validar(dados) {
  const { nome } = dados
  if (!nome || nome.trim().length === 0) {
    throw badRequest("O Nome é obrigatório e não pode ser nulo")
  }
}