// src/services/comentarios.service.js
const repositorio = require("../repositories/comentarios.repository")
const { badRequest, proibido, naoEncontrado } = require("./estado")

module.exports = {
  async update(id, dados, usuarioLogado) {
    const comentario = await repositorio.show(id)
    if (!comentario) throw naoEncontrado("Comentário não encontrado")

    if (comentario.usuario_id !== usuarioLogado.id) {
      throw proibido("Apenas o autor do comentário pode editá-lo")
    }

    if (!dados.texto || dados.texto.trim().length < 3) {
      throw badRequest("O texto do comentário precisa ter no mínimo 3 caracteres")
    }

    return repositorio.update(id, { texto: dados.texto })
  },

  async delete(id, usuarioLogado) {
    const comentario = await repositorio.show(id)
    if (!comentario) throw naoEncontrado("Comentário não encontrado")

    const ehDono = comentario.usuario_id === usuarioLogado.id
    const ehModerador = usuarioLogado.papel === "moderador"
    if (!ehDono && !ehModerador) {
      throw proibido("Sem permissão para remover este comentário")
    }

    return repositorio.delete(id)
  }
}