export interface Movie {
  id: number;
  title: string;
  type: "Movie" | "Series";
  genre: string;
  status: "watchlist" | "watching" | "watched";
  rating: number;
  year: number;
}