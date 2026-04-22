export async function up(knex) {
  // Author
  await knex.schema.createTable("Author", (table) => {
    table.increments("Id").primary();
    table.string("Pseudonym").notNullable();
  });

  // TypeOfTitle
  await knex.schema.createTable("TypeOfTitle", (table) => {
    table.increments("Id").primary();
    table.string("Type").notNullable();
  });

  // Translation
  await knex.schema.createTable("TranslationStatus", (table) => {
    table.increments("Id").primary();
    table.string("Status").notNullable();
  });

  // Release
  await knex.schema.createTable("ReleaseStatus", (table) => {
    table.increments("Id").primary();
    table.string("Status").notNullable();
  });

  // Manga
  await knex.schema.createTable("Manga", (table) => {
    table.increments("Id").primary();
    table.string("Name").notNullable();
    table.text("Description");
    table
      .integer("Author_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("Author")
      .onDelete("SET NULL");
    table
      .integer("TypeOfTitle_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("TypeOfTitle")
      .onDelete("SET NULL");
    table
      .integer("TranslationStatus_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("TranslationStatus")
      .onDelete("SET NULL");
    table
      .integer("ReleaseStatus_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("ReleaseStatus")
      .onDelete("SET NULL");
    table.timestamp("Created_At").defaultTo(knex.fn.now());
    table.timestamp("Updated_At").defaultTo(knex.fn.now());
  });

  // Genre
  await knex.schema.createTable("Genre", (table) => {
    table.increments("Id").primary();
    table.string("Name").notNullable();
  });

  // MangaGenre
  await knex.schema.createTable("MangaGenre", (table) => {
    table
      .integer("Manga_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table
      .integer("Genre_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Genre")
      .onDelete("CASCADE");
    table.primary(["Manga_Id", "Genre_Id"]);
  });

  // Tag
  await knex.schema.createTable("Tag", (table) => {
    table.increments("Id").primary();
    table.string("Name").notNullable();
  });

  // MangaTag
  await knex.schema.createTable("MangaTag", (table) => {
    table
      .integer("Manga_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table
      .integer("Tag_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Tag")
      .onDelete("CASCADE");
    table.primary(["Manga_Id", "Tag_Id"]);
  });

  // RatingManga
  await knex.schema.createTable("RatingManga", (table) => {
    table
      .integer("Manga_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table
      .integer("userId")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
    table.integer("Value").notNullable().checkBetween([1, 10]);
    table.timestamp("Created_At").defaultTo(knex.fn.now());
    table.primary(["Manga_Id", "userId"]);
  });

  // TranslatorTeam
  await knex.schema.createTable("TranslatorTeam", (table) => {
    table.increments("Id").primary();
    table.string("Name").notNullable();
  });

  // TranslatorTeamUser
  await knex.schema.createTable("TranslatorTeamUser", (table) => {
    table
      .integer("Team_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("TranslatorTeam")
      .onDelete("CASCADE");
    table
      .integer("userId")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
    table.enu("Role", ["Admin", "Moderator"], {
      useNative: true,
      enumName: "team_roles",
    });
    table.primary(["Team_Id", "userId"]);
  });

  // MangaTranslators
  await knex.schema.createTable("MangaTranslators", (table) => {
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
    table.primary(["Team_Id", "Manga_Id"]);
  });

  // MangaPages
  await knex.schema.createTable("MangaPages", (table) => {
    table.increments("Id").primary();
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
    table.integer("Page").notNullable();
    table.string("Image_URL");
    table.timestamp("Created_At").defaultTo(knex.fn.now());
    table.timestamp("Updated_At").defaultTo(knex.fn.now());
  });

  // Comment
  await knex.schema.createTable("Comment", (table) => {
    table.increments("Id").primary();
    table
      .integer("userId")
      .unsigned()
      .nullable()
      .references("id")
      .inTable("users")
      .onDelete("SET NULL");
    table
      .integer("Manga_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table
      .integer("MangaPage_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("MangaPages")
      .onDelete("CASCADE");
    table
      .integer("Parent_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("Comment")
      .onDelete("CASCADE");
    table.text("Content").notNullable();
    table.timestamp("Created_At").defaultTo(knex.fn.now());
  });

  // CommentVote
  await knex.schema.createTable("CommentVote", (table) => {
    table.increments("Id").primary();
    table
      .integer("userId")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
    table
      .integer("Comment_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Comment")
      .onDelete("CASCADE");
    table.integer("Value").notNullable();
    table.unique(["Comment_Id", "userId"]);
  });

  // Lists
  await knex.schema.createTable("Lists", (table) => {
    table.increments("Id").primary();
    table
      .integer("userId")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
    table.string("Name");
  });

  // ListManga
  await knex.schema.createTable("ListManga", (table) => {
    table
      .integer("List_Id")
      .unsigned()
      .notNullable()
      .references("Id")
      .inTable("Lists")
      .onDelete("CASCADE");
    table
      .integer("Manga_Id")
      .unsigned()
      .nullable()
      .references("Id")
      .inTable("Manga")
      .onDelete("CASCADE");
    table.primary(["List_Id", "Manga_Id"]);
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists("ListManga");
  await knex.schema.dropTableIfExists("Lists");

  await knex.schema.dropTableIfExists("CommentVote");
  await knex.schema.dropTableIfExists("Comment");

  await knex.schema.dropTableIfExists("MangaPages");

  await knex.schema.dropTableIfExists("MangaTranslators");

  await knex.schema.dropTableIfExists("TranslatorTeamUser");
  await knex.schema.dropTableIfExists("TranslatorTeam");
  await knex.schema.raw("DROP TYPE IF EXISTS team_roles");

  await knex.schema.dropTableIfExists("RatingManga");

  await knex.schema.dropTableIfExists("MangaTag");
  await knex.schema.dropTableIfExists("MangaGenre");

  await knex.schema.dropTableIfExists("Tag");
  await knex.schema.dropTableIfExists("Genre");

  await knex.schema.dropTableIfExists("ReleaseStatus");

  await knex.schema.dropTableIfExists("TranslationStatus");

  await knex.schema.dropTableIfExists("Manga");
  await knex.schema.dropTableIfExists("TypeOfTitle");
  await knex.schema.dropTableIfExists("Author");
}
