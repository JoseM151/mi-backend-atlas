import { createApp } from './app.js';
import { MovieModel } from './models/mysql/movies.js';
import { createMovieTable } from './schemas/mysql/movies.js';


await createMovieTable();


createApp({ movieModel: MovieModel });
