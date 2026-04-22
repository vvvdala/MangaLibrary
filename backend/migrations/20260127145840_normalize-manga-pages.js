/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table.dropColumn("Manga_Id");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table
      .integer("Manga_Id")
      .unsigned()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
  });

  await knex.schema.alterTable("MangaPages", (table) => {
    table.integer("Manga_Id").notNullable().alter();
  });
}
