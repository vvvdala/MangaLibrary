/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex("Author").del();
  await knex("Author").insert([
    { Id: 1, Pseudonym: "Eiichiro Oda" },
    { Id: 2, Pseudonym: "Masashi Kishimoto" },
    { Id: 3, Pseudonym: "Tite Kubo" },
    { Id: 4, Pseudonym: "Hajime Isayama" },
    { Id: 5, Pseudonym: "Akira Toriyama" },
  ]);
};
