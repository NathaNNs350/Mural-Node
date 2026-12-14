// knexfile.js
require('dotenv').config()
const path = require("path")
const config = require("./src/config")

module.exports = {
  development: {
    client: "sqlite3",
    connection: {
      filename: config.dbArquivo
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.resolve(__dirname, "src", "infra", "database", "migrations")
    },
    seeds: {
      directory: path.resolve(__dirname, "src", "infra", "database", "seeds")
    },
    pool: {
      afterCreate: (conn, done) => {
        conn.run("PRAGMA foreign_keys = ON", done)
      }
    }
  },

  stage: {
    client: 'pg',
    connection: process.env.POSTGRES_CONNECTIONSTRING,
    migrations: {
      directory: path.resolve(__dirname, "src", "infra", "database", "migrations")
    },
    // Onde ficam os arquivos de seed
    seeds: {
      directory: path.resolve(__dirname, "src", "infra", "database", "seeds")
    },
    searchPath: ['knex', 'public'],

  }
}