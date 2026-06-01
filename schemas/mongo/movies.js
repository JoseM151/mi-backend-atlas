import mongoose from "mongoose";
import { trim } from "zod";
import { number } from "zod";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
    },
    year: {
      type: Number,
      required: true,
      min: [1900, "Year cannot be before 1900."],
      max: [2025, "Year cannot be after 2025."],
    },
    director: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: [true, "Movie duration is required"],
      min: [1, "Duration must be at least 1 minute."],
    },
    poster: {
      type: String,
      required: true,
      match: [/^https?:\/\/.+\..+/, "Poster must be a valid URL"],
    },
    genre: {
      type: [String],
      required: true,
      enum: {
        values: [
          "Action",
          "Adventure",
          "Comedy",
          "Drama",
          "Crime",
          "Fantasy",
          "Horror",
          "Thriller",
          "Sci-Fi",
        ],
        message: "Genre must be one of the allowed values.",
      },
    },
  },
  {
    timestamps: true,
  },
);

export const Movie = mongoose.model("Movie", movieSchema);
