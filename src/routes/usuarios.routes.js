// src/routes/usuarios.routes.js
const express = require("express")
const controller = require("../controllers/usuarios.controller")
const autenticar = require("../middlewares/autenticar")
const permitir = require("../middlewares/permitir")

const rotas = express.Router()

rotas.post("/registrar", controller.registrar)
rotas.post("/entrar", controller.entrar)

rotas.get("/eu", autenticar, controller.eu)
rotas.get("/:id/posts", autenticar, permitir("leitor", "autor", "moderador"), controller.posts)
rotas.get("/:id/comentarios", autenticar, permitir("leitor", "autor", "moderador"), controller.comentarios)

rotas.get("/", autenticar, permitir("moderador"), controller.index)
rotas.get("/:id", autenticar, permitir("moderador"), controller.show)
rotas.put("/:id", autenticar, permitir("moderador"), controller.update)
rotas.delete("/:id", autenticar, permitir("moderador"), controller.delete)
rotas.patch("/:id/papel", autenticar, permitir("moderador"), controller.alterarPapel)

module.exports = rotas