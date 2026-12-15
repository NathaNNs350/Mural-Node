const servico = require("../services/comentarios.service")
const { badRequest } = require("../services/estado")

module.exports = {
  async update(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      const comentario = await servico.update(id, req.body, req.usuario)
      res.status(200).json(comentario)
    } catch (estado) {
      next(estado)
    }
  },

  async delete(req, res, next) {
    try {
      const id = Number(req.params.id)
      if (isNaN(id) || id <= 0) throw badRequest("ID inválido")
      await servico.delete(id, req.usuario)
      res.status(204).send()
    } catch (estado) {
      next(estado)
    }
  }
}