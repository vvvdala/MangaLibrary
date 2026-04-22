/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('TypeOfTitle').del()
  await knex('TypeOfTitle').insert([
    {Id: 1, Type: 'Manhwa'},
    {Id: 2, Type: 'Manga'},
    {Id: 3, Type: 'Manhua'}
  ]);
};
