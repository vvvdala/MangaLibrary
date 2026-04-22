/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable("Chapter", (table) => {
    table.increments("Id").primary();
    table
      .integer("Manga_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table
      .integer("Team_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("TranslatorTeam")
      .onDelete("SET NULL");
    table.integer("Volume").nullable();
    table.string("Number", 20).notNullable();
    table.string("Name").nullable();
    table.timestamp("Published_At").defaultTo(knex.fn.now());

    table.unique(["Manga_Id", "Team_Id", "Volume", "Number"]);
  });

  await knex.schema.alterTable("MangaPages", (table) => {
    table.dropColumn("Chapter");
    table.dropColumn("Team_Id");
    table
      .integer("Chapter_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Chapter")
      .onDelete("CASCADE");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table.dropColumn("Chapter_Id");
    table.integer("Chapter");
    table
      .integer("Team_Id")
      .unsigned()
      .references("Id")
      .inTable("TranslatorTeam")
      .onDelete("SET NULL");
  });
  await knex.schema.dropTableIfExists("Chapter");
}
