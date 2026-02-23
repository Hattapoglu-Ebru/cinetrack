import { useState, useEffect } from "react";
import type { Movie } from "../interfaces/movie";
import { getStoredMovies, saveMovies } from "../utils/storage";

const SAMPLE_MOVIES: Movie[] = [
  { id: 1, title: "Dune: Part Two",  type: "Movie",  genre: "Sci-Fi",  status: "watched",   rating: 5, year: 2024 },
  { id: 2, title: "Shōgun",          type: "Series", genre: "Drama",   status: "watching",  rating: 4, year: 2024 },
  { id: 3, title: "Interstellar",    type: "Movie",  genre: "Sci-Fi",  status: "watchlist", rating: 0, year: 2014 },
  { id: 4, title: "The Bear",        type: "Series", genre: "Drama",   status: "watched",   rating: 5, year: 2023 },
];

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const stored = getStoredMovies();
    if (stored.length > 0) {
      setMovies(stored);
    } else {
      setMovies(SAMPLE_MOVIES);
      saveMovies(SAMPLE_MOVIES);
    }
  }, []);

  const addMovie = (movie: Omit<Movie, "id">) => {
    const newMovie: Movie = { ...movie, id: Date.now() };
    const updated = [...movies, newMovie];
    setMovies(updated);
    saveMovies(updated);
  };

  const updateMovie = (id: number, data: Partial<Omit<Movie, "id">>) => {
    const updated = movies.map((m) => (m.id === id ? { ...m, ...data } : m));
    setMovies(updated);
    saveMovies(updated);
  };

  const deleteMovie = (id: number) => {
    const updated = movies.filter((m) => m.id !== id);
    setMovies(updated);
    saveMovies(updated);
  };

  return { movies, addMovie, updateMovie, deleteMovie };
}