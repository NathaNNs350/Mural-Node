const db = require("../infra/database")
const TABELA = "comentarios"

module.exports = {
  async show(id) {
    return db(TABELA).where({ id }).first()
  },

  async listarPorPost(postId) {
    return db(TABELA)
      .innerJoin("usuarios", "comentarios.usuario_id", "usuarios.id")
      .select(
        "comentarios.id",
        "comentarios.texto",
        "comentarios.criado_em as criadoEm",
        "comentarios.usuario_id as usuario_id",
        "usuarios.nome as usuario_nome"
      )
      .where("comentarios.post_id", postId)
      .orderBy("comentarios.criado_em", "asc")
  },

  async create(dados) {
    const [id] = await db(TABELA).insert(dados)
    return db(TABELA)
      .innerJoin("usuarios", "comentarios.usuario_id", "usuarios.id")
      .select(
        "comentarios.id",
        "comentarios.texto",
        "comentarios.criado_em as criadoEm",
        "comentarios.usuario_id as usuario_id",
        "usuarios.nome as usuario_nome"
      )
      .where("comentarios.id", id)
      .first()
  },

  async update(id, dados) {
    const linhas = await db(TABELA).where({ id }).update(dados)
    if (linhas === 0) return null
    return this.show(id)
  },

  async delete(id) {
    const linhas = await db(TABELA).where({ id }).del()
    return linhas > 0
  }
}