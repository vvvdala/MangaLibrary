/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.alterTable("users", (table) => {
    table.string("role").defaultTo("user");
  });

  await knex.schema.createTable("ChangeRequest", (table) => {
    table.increments("Id").primary();
    table.enu(
      "Entity_Type",
      ["manga", "author", "translator_team", "chapter"],
      { useNative: true, enumName: "entity_type" }
    );
    table.enu(
      "Action",
      ["create", "update", "delete", "add_relation", "remove_relation"],
      { useNative: true, enumName: "change_action" }
    );
    table.enu("Status", ["pending", "approved", "rejected"], {
      useNative: true,
      enumName: "request_status",
    });
    table.integer("Entity_Id").unsigned().nullable();
    table.jsonb("Changes").notNullable();
    table.text("Comment").nullable();
    table.text("Moderator_Comment").nullable();
    table
      .integer("Moderator_Id")
      .unsigned()
      .nullable()
      .references("id")
      .inTable("users")
      .onDelete("SET NULL");
    table.timestamp("Created_At").defaultTo(knex.fn.now());
    table.timestamp("Updated_At").defaultTo(knex.fn.now());
    table.timestamp("Moderated_At").nullable();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.alterTable("users", (table) => {
    table.dropColumn("role");
  });
  await knex.schema.dropTableIfExists("ChangeRequest");
}
