// src/routes/posts.routes.js
const express = require("express")
const controller = require("../controllers/posts.controller")
const autenticar = require("../middlewares/autenticar")
const permitir = require("../middlewares/permitir")

const rotas = express.Router()

rotas.get("/rascunhos", autenticar, permitir("autor", "moderador"), controller.rascunhos)

rotas.get("/", controller.index)
rotas.get("/:id", autenticar.opcional, controller.show)
rotas.get("/:id/comentarios", controller.listarComentarios)

rotas.post("/", autenticar, permitir("autor", "moderador"), controller.create)
rotas.put("/:id", autenticar, permitir("autor", "moderador"), controller.update)
rotas.delete("/:id", autenticar, permitir("autor", "moderador"), controller.delete)
rotas.patch("/:id/publicacao", autenticar, permitir("autor", "moderador"), controller.alterarPublicacao)

rotas.post("/:id/comentarios", autenticar, permitir("leitor", "autor", "moderador"), controller.criarComentario)

module.exports = rotas