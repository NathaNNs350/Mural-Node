const db = require("../infra/database")
const TABELA = "usuarios"
const COLUNAS_PUBLICAS = ["id", "nome", "email", "papel", "criado_em"]

module.exports = {
  async index() {
    return db(TABELA).select(COLUNAS_PUBLICAS).orderBy("nome", "asc")
  },

  async show(id) {
    return db(TABELA).select(COLUNAS_PUBLICAS).where({ id }).first()
  },

  async buscarPorEmail(email) {
    return db(TABELA).where({ email }).first()
  },

  async create(dados) {
    const [id] = await db(TABELA).insert(dados)
    return this.show(id)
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