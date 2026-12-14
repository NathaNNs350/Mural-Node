const servico = require("../services/usuarios.service")
const { badRequest } = require("../services/estado")

module.exports = {
  async registrar(req, res, next) {
    try {
      const usuario = await servico.registrar(req.body)
      res.status(201).json(usuario)
    } catch (erro) {
      next(erro)
    }
  },

  async entrar(req, res, next) {
    try {
      const resposta = await servico.entrar(req.body)
      res.status(200).json(resposta)
    } catch (erro) {
      next(erro)
    }
  },

  async eu(req, res, next) {
    try {
      const usuario = await servico.show(req.usuario.id)
      res.status(200).json(usuario)
    } catch (erro) {
      next(erro)
    }
  },

  async index(req, res, next) {
    try {
      res.status(200).json(await servico.index())
    } catch (erro) {
      next(erro)
    }
  },

  async show(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      res.status(200).json(await servico.show(id))
    } catch (erro) {
      next(erro)
    }
  },

  async alterarPapel(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      const atualizado = await servico.alterarPapel(id, req.body.papel, req.usuario)
      res.status(200).json(atualizado)
    } catch (erro) {
      next(erro)
    }
  },

  async update(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      res.status(200).json(await servico.update(id, req.body))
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
  },

  async posts(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      res.status(200).json(await servico.listarPostsDoUsuario(id, req.usuario))
    } catch (erro) {
      next(erro)
    }
  },

  async comentarios(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      res.status(200).json(await servico.listarComentariosDoUsuario(id))
    } catch (erro) {
      next(erro)
    }
  }
}