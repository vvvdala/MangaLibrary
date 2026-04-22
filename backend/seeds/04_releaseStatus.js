/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('ReleaseStatus').del()
  await knex('ReleaseStatus').insert([
    {Id: 1, Status: 'In progress'},
    {Id: 2, Status: 'Completed'},
    {Id: 3, Status: 'Suspended'},
  ]);
};
