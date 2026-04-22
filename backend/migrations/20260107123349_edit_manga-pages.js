/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table
      .integer("Team_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("TranslatorTeam")
      .onDelete("CASCADE");
    table
      .integer("Manga_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table.integer("Chapter").notNullable();
    table.dropColumn("Chapter_Id");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table.dropColumn("Team_Id");
    table.dropColumn("Manga_Id");
    table.dropColumn("Chapter");
    table.integer("Chapter_Id");
  });
}
