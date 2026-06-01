import { poolPromise } from '../../config/dbMysql.js';
import crypto from 'node:crypto';

export class MovieModel {
  static async getAll({ genre }) {
    const pool = await poolPromise;

    if (genre) {
      const lowerCaseGenre = genre.toLowerCase();

      const [movies] = await pool.query(
        `SELECT id, title, year, director, duration, poster, genre 
         FROM movies WHERE JSON_CONTAINS(LOWER(genre), ?)`,
        [`"${lowerCaseGenre}"`]
      );
      return movies;
    }

    const [movies] = await pool.query(
      `SELECT id, title, year, director, duration, poster, genre FROM movies`
    );
    return movies;
  }

  static async getById({ id }) {
    const pool = await poolPromise;
    const [movies] = await pool.query(
      `SELECT id, title, year, director, duration, poster, genre 
       FROM movies WHERE id = ?`,
      [id]
    );

    if (movies.length === 0) return null;
    return movies[0];
  }

  static async create({ input }) {
    const pool = await poolPromise;
    const { title, year, director, duration, poster, genre } = input;
    

    const uuid = crypto.randomUUID();

    try {
      await pool.query(
        `INSERT INTO movies (id, title, year, director, duration, poster, genre) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [uuid, title, year, director, duration, poster, JSON.stringify(genre)]
      );
    } catch (e) {
      throw new Error('Error creating movie');
    }

    const [movies] = await pool.query(
      `SELECT id, title, year, director, duration, poster, genre 
       FROM movies WHERE id = ?`,
      [uuid]
    );

    return movies[0];
  }

  static async delete({ id }) {
    const pool = await poolPromise;
    const [result] = await pool.query(
      `DELETE FROM movies WHERE id = ?`,
      [id]
    );

    return result.affectedRows > 0;
  }

  static async update({ id, input }) {
    const pool = await poolPromise;
    const fields = Object.keys(input);
    
    if (fields.length === 0) return await this.getById({ id });


    const setClause = fields.map((key) => `${key} = ?`).join(', ');
    const values = fields.map((key) => {
        if (key === 'genre') return JSON.stringify(input[key]);
        return input[key];
    });

    values.push(id);

    await pool.query(
      `UPDATE movies SET ${setClause} WHERE id = ?`,
      values
    );

    return await this.getById({ id });
  }
}
