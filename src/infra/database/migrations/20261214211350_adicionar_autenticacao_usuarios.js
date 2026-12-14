exports.up = function (knex) {
    return knex.schema.alterTable("usuarios", function (table) {
        table.text("senha_hash")
        table.text("papel").notNullable().defaultTo("leitor")
    })
}

exports.down = function (knex) {
    return knex.schema.alterTable("usuarios", function (table) {
        table.dropColumn("papel")
        table.dropColumn("senha_hash")
    })
}