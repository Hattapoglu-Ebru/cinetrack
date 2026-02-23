import type { Movie } from "../interfaces/movie";
import MovieCard from "./MovieCard";

interface Props {
  movies: Movie[];
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
}

export default function MovieList({ movies, onEdit, onDelete }: Props) {
  if (movies.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">🍿</div>
        <div className="empty-text">Nothing here yet!</div>
        <p>Click ＋ Add New to get started</p>
      </div>
    );
  }
  return (
    <div className="grid">
      {movies.map(m => <MovieCard key={m.id} movie={m} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  );
}