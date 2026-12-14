const path = require("path")
require("dotenv").config({ quiet: true })

module.exports = {
    porta: Number(process.env.PORTA) || 3000,
    dbArquivo: path.resolve(__dirname, "infra", "database", process.env.DB_ARQUIVO || "mural.sqlite"),
    jwtSegredo: process.env.JWT_SEGREDO,
    jwtExpiracao: process.env.JWT_EXPIRACAO || "1h"
}