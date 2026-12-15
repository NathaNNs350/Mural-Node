// src/controllers/categorias.controller.js
const servico = require("../services/categorias.service")
const postsServico = require("../services/posts.service")
const { badRequest } = require("../services/estado")

module.exports = {
  async index(req, res, next) {
    try {
      const filtros = { nome: req.query.nome }
      const categorias = await servico.index(filtros)
      res.status(200).json(categorias)
    } catch (erro) {
      next(erro)
    }
  },

  async show(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      const categoria = await servico.show(id)
      return res.status(200).json(categoria)
    } catch (erro) {
      next(erro)
    }
  },

  async posts(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      await servico.show(id)
      const lista = await postsServico.index({ categoriaId: id })
      return res.status(200).json(lista)
    } catch (erro) {
      next(erro)
    }
  },

  async create(req, res, next) {
    try {
      const categoria = await servico.create(req.body)
      res.status(201).json(categoria)
    } catch (erro) {
      next(erro)
    }
  },

  async update(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      const categoria = await servico.update(id, req.body)
      res.status(200).json(categoria)
    } catch (erro) {
      next(erro)
    }
  },

  async delete(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      await servico.delete(id)
      res.status(204).send()
    } catch (erro) {
      next(erro)
    }
  }
}