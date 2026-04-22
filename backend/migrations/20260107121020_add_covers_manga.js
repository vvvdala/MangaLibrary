/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("Manga", (table) => {
    table.string("Cover_URL");
    table.string("BackgroundCover_URL");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("Manga", (table) => {
    table.dropColumn("Cover_URL");
    table.dropColumn("BackgroundCover_URL");
  });
}
