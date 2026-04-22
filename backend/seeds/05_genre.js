/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('Genre').del();

  // Inserts seed entries
  await knex('Genre').insert([
    { Id: 1, Name: 'Shonen' },
    { Id: 2, Name: 'Shojo' },
    { Id: 3, Name: 'Seinen' },
    { Id: 4, Name: 'Josei' },
    { Id: 5, Name: 'Action' },
    { Id: 6, Name: 'Adventure' },
    { Id: 7, Name: 'Comedy' },
    { Id: 8, Name: 'Drama' },
    { Id: 9, Name: 'Fantasy' },
    { Id: 10, Name: 'Horror' },
    { Id: 11, Name: 'Mystery' },
    { Id: 12, Name: 'Romance' },
    { Id: 13, Name: 'Sci-Fi' },
    { Id: 14, Name: 'Sports' },
    { Id: 15, Name: 'Thriller' },
    { Id: 16, Name: 'Slice of Life' },
    { Id: 17, Name: 'Supernatural' },
    { Id: 18, Name: 'Psychological' },
    { Id: 19, Name: 'Isekai' },
    { Id: 20, Name: 'Mecha' },
    { Id: 21, Name: 'Historical' },
    { Id: 22, Name: 'School' },
    { Id: 23, Name: 'Martial Arts' },
    { Id: 24, Name: 'Ecchi' },
    { Id: 25, Name: 'Harem' }
  ]);
};