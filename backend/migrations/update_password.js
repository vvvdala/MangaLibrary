export async function up(knex) {
    return knex.schema.alterTable('users', (table) => {
        table.string('password').nullable().alter();
    });
}

export async function down(knex) {
    return knex.schema.alterTable('users', (table) => {
        table.string('password').notNullable().alter();
    });
}