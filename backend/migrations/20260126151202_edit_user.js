/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex("users")
    .whereNull("avatar")
    .update({ avatar: "avatars/default.webp" });
  await knex.schema.alterTable("users", (table) => {
    table.dropColumn("Avatar_URL");
    table.string("avatar").defaultTo("avatars/default.webp").alter();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("users", (table) => {
    table.string("avatar").defaultTo(null).alter();
    table.string("Avatar_URL");
  });
}
