const app = require("./src/app")
const config = require("./src/config")

app.listen(config.porta, () => {
    console.log(`Servidor rodando em http://localhost:${config.porta}`)
})