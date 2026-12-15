// src/routes/categorias.routes.js
const express = require("express")
const controller = require("../controllers/categorias.controller")
const autenticar = require("../middlewares/autenticar")
const permitir = require("../middlewares/permitir")

const rotas = express.Router()

rotas.get("/", controller.index)
rotas.get("/:id", controller.show)
rotas.get("/:id/posts", controller.posts)

rotas.post("/", autenticar, permitir("moderador"), controller.create)
rotas.put("/:id", autenticar, permitir("moderador"), controller.update)
rotas.delete("/:id", autenticar, permitir("moderador"), controller.delete)

module.exports = rotas