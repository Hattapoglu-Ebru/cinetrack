import type { Movie } from "../interfaces/movie";

const KEY = "cinetrack_movies";

export const getStoredMovies = (): Movie[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveMovies = (movies: Movie[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(movies));
};