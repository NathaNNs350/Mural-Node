const jwt = require("jsonwebtoken")
const config = require("../config")
const { naoAutenticado } = require("../services/estado")

function autenticar(req, res, next) {
  const [tipo, token] = (req.headers.authorization || "").split(" ")

  if (tipo !== "Bearer" || !token) {
    return next(naoAutenticado("Token não informado"))
  }

  try {
    const payload = jwt.verify(token, config.jwtSegredo)
    req.usuario = {
      id: Number(payload.sub),
      papel: payload.papel
    }
    next()
  } catch (erro) {
    const msg = erro.name === "TokenExpiredError" ? "Token expirado" : "Token inválido"
    next(naoAutenticado(msg))
  }
}

autenticar.opcional = function (req, res, next) {
  const [tipo, token] = (req.headers.authorization || "").split(" ")
  if (tipo === "Bearer" && token) {
    try {
      const payload = jwt.verify(token, config.jwtSegredo)
      req.usuario = {
        id: Number(payload.sub),
        papel: payload.papel
      }
    } catch (_) {}
  }
  next()
}

module.exports = autenticar