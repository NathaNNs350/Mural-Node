const { proibido } = require("../services/estado")

function permitir(...papeis) {
  return function (req, res, next) {
    if (!req.usuario || !papeis.includes(req.usuario.papel)) {
      return next(proibido("Acesso negado"))
    }
    next()
  }
}

module.exports = permitir