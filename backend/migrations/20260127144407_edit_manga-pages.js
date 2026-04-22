/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table.dropColumn("Team_Id");
    table
      .integer("Chapter_Id")
      .unsigned()
      .references("Id")
      .inTable("Chapter")
      .onDelete("CASCADE");
    table.dropColumn("Chapter");
  });
  await knex.schema.alterTable("MangaPages", (table) => {
    table.integer("Chapter_Id").notNullable().alter();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("MangaPages", (table) => {
    table
      .integer("Team_Id")
      .unsigned()
      .references("Id")
      .inTable("TranslatorTeam")
      .onDelete("CASCADE");
    table.integer("Chapter");
    table.dropColumn("Chapter_Id");
  });
  await knex.schema.alterTable("MangaPages", (table) => {
    table.integer("Team_Id").notNullable().alter();
    table.integer("Chapter").notNullable().alter();
  });
}
