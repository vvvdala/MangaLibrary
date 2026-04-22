/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("TranslatorTeam", (table) => {
    table
      .string("Avatar_URL")
      .notNullable()
      .defaultTo(
        "https://storage.googleapis.com/manga-images/teams/default.webp",
      )
      .alter();
  });

  await knex("users")
    .where("avatar", "avatars/default.webp")
    .update({
      avatar: "https://storage.googleapis.com/manga-images/users/default.jpg",
    });

  await knex.schema.alterTable("users", (table) => {
    table
      .string("avatar")
      .notNullable()
      .defaultTo(
        "https://storage.googleapis.com/manga-images/users/default.jpg",
      )
      .alter();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("TranslatorTeam", (table) => {
    table.string("Avatar_URL").nullable().alter();
  });

  await knex.schema.alterTable("users", (table) => {
    table.string("avatar").nullable().alter();
  });
}
