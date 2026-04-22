/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("TranslatorTeam", (table) => {
    table.string("Avatar_URL").defaultTo("avatars/default.webp");
  });

  await knex("TranslatorTeam")
    .whereNull("Avatar_URL")
    .update({ Avatar_URL: "avatars/default.webp" });

  await knex.schema.alterTable("TranslatorTeam", (table) => {
    table.string("Avatar_URL").notNullable().alter();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("TranslatorTeam", (table) => {
    table.dropColumn("Avatar_URL");
  });
}
