function criarStatus(mensagem, status = 500) {
  const estado = new Error(mensagem)
  estado.status = status
  return estado
}

const badRequest = (msg = "Requisição inválida") => criarStatus(msg, 400)
const naoAutenticado = (msg = "Não autenticado") => criarStatus(msg, 401)
const proibido = (msg = "Acesso negado") => criarStatus(msg, 403)
const naoEncontrado = (msg = "Recurso não encontrado") => criarStatus(msg, 404)
const conflito = (msg = "Conflito de dados") => criarStatus(msg, 409)
const erroInterno = (msg = "Erro interno do servidor") => criarStatus(msg, 500)

module.exports = {
  criarStatus,
  badRequest,
  naoAutenticado,
  proibido,
  naoEncontrado,
  conflito,
  erroInterno
}