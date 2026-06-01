import { poolPromise } from '../../config/dbMysql.js';

export const createMovieTable = async () => {
  const pool = await poolPromise;
  
  const query = `
    CREATE TABLE IF NOT EXISTS movies (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      year INT NOT NULL CHECK (year >= 1900 AND year <= 2025),
      director VARCHAR(255) NOT NULL,
      duration INT NOT NULL CHECK (duration >= 1),
      poster TEXT NOT NULL,
      genre JSON NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
  `;
  
  try {
    await pool.query(query);
    console.log('Movies table is ready (MySQL)');
  } catch (error) {
    console.error('Error creating movies table:', error);
  }
};
