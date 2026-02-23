import type { Movie } from "../interfaces/movie";

interface Props {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
}

const STATUS_MAP = {
  watchlist: { label: "📋 Want to Watch", color: "#c084fc", pastel: "rgba(192,132,252,0.18)", dark: "#e9d5ff" },
  watching:  { label: "▶️ Watching",      color: "#34d399", pastel: "rgba(52,211,153,0.18)",  dark: "#a7f3d0" },
  watched:   { label: "✅ Watched",        color: "#fb923c", pastel: "rgba(251,146,60,0.18)",  dark: "#fed7aa" },
};

const GRAD_MAP: Record<string, string> = {
  watchlist: "linear-gradient(90deg,#c084fc,#a855f7)",
  watching:  "linear-gradient(90deg,#34d399,#10b981)",
  watched:   "linear-gradient(90deg,#fb923c,#f97316)",
};

const GLOW_MAP: Record<string, string> = {
  watchlist: "rgba(168,85,247,0.35)",
  watching:  "rgba(52,211,153,0.3)",
  watched:   "rgba(251,146,60,0.3)",
};

export default function MovieCard({ movie, onEdit, onDelete }: Props) {
  const st = STATUS_MAP[movie.status];

  return (
    <div className="card" style={{
      ["--grad" as string]: GRAD_MAP[movie.status],
      ["--glow" as string]: GLOW_MAP[movie.status],
      ["--pastel" as string]: st.pastel,
      ["--ptext" as string]: st.dark,
    }}>
      <div className="card-glow" />
      <div className="card-header">
        <div className="card-type-badge">{movie.type === "Movie" ? "🎬" : "📺"} {movie.type}</div>
        <span className="genre-chip">{movie.genre}</span>
      </div>
      <div className="card-title">{movie.title}</div>
      <div className="card-year">{movie.year}</div>
      <div className="status-pill">{st.label}</div>
      {movie.rating > 0 && (
        <div style={{ marginBottom: 6, display: "flex", gap: 2 }}>
          {[1,2,3,4,5].map(s => (
            <span key={s} style={{ fontSize: 15, filter: s <= movie.rating ? "none" : "grayscale(1) opacity(0.2)" }}>⭐</span>
          ))}
        </div>
      )}
      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(movie)}>✏️ Edit</button>
        <button className="btn-del" onClick={() => onDelete(movie.id)}>🗑</button>
      </div>
    </div>
  );
}