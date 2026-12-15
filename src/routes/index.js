// src/routes/index.js
const express = require("express")

const categoriasRoutes = require("./categorias.routes")
const postsRoutes = require("./posts.routes")
const usuariosRoutes = require("./usuarios.routes")
const comentariosRoutes = require("./comentarios.routes")

const rotas = express.Router()

rotas.use("/categorias", categoriasRoutes)
rotas.use("/posts", postsRoutes)
rotas.use("/usuarios", usuariosRoutes)
rotas.use("/comentarios", comentariosRoutes)

module.exports = rotas