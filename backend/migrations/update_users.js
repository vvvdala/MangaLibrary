export async function up(knex) {
    return knex.schema.alterTable('users', (table) => {
        table.string('provider').defaultTo('local');
        table.string('provider_id').nullable();
        table.string('name');
        table.string('avatar').nullable();
    })
}

export async function down(knex) {
  return knex.schema.alterTable('users', (table) => {
    table.dropColumn('provider');
    table.dropColumn('provider_id');
    table.dropColumn('name');
    table.dropColumn('avatar');
  });
};