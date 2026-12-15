// src/routes/comentarios.routes.js
const express = require("express")
const controller = require("../controllers/comentarios.controller")
const autenticar = require("../middlewares/autenticar")
const rotas = express.Router()

rotas.put("/:id", autenticar, controller.update)
rotas.delete("/:id", autenticar, controller.delete)

module.exports = rotas