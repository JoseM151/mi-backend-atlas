import connectDB from './config/dbMongo.js';
import { createApp } from './app.js';
import { MovieModel } from './models/mongo/movies.js';

await connectDB();
createApp({ movieModel: MovieModel });