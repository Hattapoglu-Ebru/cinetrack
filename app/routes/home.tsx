import { useState } from "react";
import type { Movie } from "../interfaces/movie";
import { useMovies } from "../hooks/useMovies";
import MovieList from "../components/MovieList";
import MovieForm from "../components/MovieForm";
export const ssr = false;
type FilterType = "all" | "watchlist" | "watching" | "watched";

const ORBS = [
  { w:600, h:600, top:"-20%",  left:"-15%",  bg:"radial-gradient(circle, rgba(168,85,247,0.22) 0%, transparent 65%)", anim:"orb0", dur:"10s" },
  { w:550, h:550, top:"5%",    right:"-18%", bg:"radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 65%)", anim:"orb1", dur:"12s" },
  { w:500, h:500, bottom:"-5%",left:"10%",   bg:"radial-gradient(circle, rgba(52,211,153,0.15) 0%, transparent 65%)", anim:"orb2", dur:"14s" },
  { w:400, h:400, top:"38%",   left:"-10%",  bg:"radial-gradient(circle, rgba(251,207,232,0.14) 0%, transparent 65%)", anim:"orb0", dur:"16s" },
  { w:450, h:450, bottom:"5%", right:"-5%",  bg:"radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 65%)", anim:"orb1", dur:"18s" },
  { w:320, h:320, top:"25%",   left:"40%",   bg:"radial-gradient(circle, rgba(251,146,60,0.13) 0%, transparent 65%)", anim:"orb2", dur:"11s" },
  { w:360, h:360, top:"60%",   right:"20%",  bg:"radial-gradient(circle, rgba(192,132,252,0.16) 0%, transparent 65%)", anim:"orb0", dur:"13s" },
];

export default function Home() {
  const { movies, addMovie, updateMovie, deleteMovie } = useMovies();
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  const counts = {
    all: movies.length,
    watchlist: movies.filter(m => m.status === "watchlist").length,
    watching:  movies.filter(m => m.status === "watching").length,
    watched:   movies.filter(m => m.status === "watched").length,
  };

  const filtered = movies.filter(m =>
    (filter === "all" || m.status === filter) &&
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (data: Omit<Movie, "id">) => {
    if (editingMovie) updateMovie(editingMovie.id, data);
    else addMovie(data);
    setShowForm(false);
    setEditingMovie(null);
  };

  const handleEdit = (movie: Movie) => { setEditingMovie(movie); setShowForm(true); };
  const handleCancel = () => { setShowForm(false); setEditingMovie(null); };

  return (
    <div className="app">
      {/* Orbs */}
      <div className="orbs">
        {ORBS.map((o, i) => (
          <div key={i} className="orb" style={{
            width: o.w, height: o.h,
            top: o.top, left: o.left, right: o.right, bottom: o.bottom,
            background: o.bg,
            animation: `${o.anim} ${o.dur} ease-in-out infinite`,
            animationDelay: `${i * -2.5}s`,
          }} />
        ))}
      </div>

      {/* Header */}
      <div className="header">
        <div className="header-top">
          <div>
            <div className="logo">🎬 CineTrack</div>
            <div className="logo-sub">My Movie & Series Watchlist</div>
          </div>
          <button className="add-btn" onClick={() => { 
          setEditingMovie(null); 
          setShowForm(true); 
        }}>＋ Add New</button>
        </div>
        <div className="tabs">
          {([["all","🎞 All"],["watchlist","📋 Want to Watch"],["watching","▶️ Watching"],["watched","✅ Watched"]] as [FilterType, string][]).map(([v, l]) => (
            <button key={v} className={`tab ${filter === v ? "active" : ""}`} onClick={() => setFilter(v)}>
              {l}<span className="badge">{counts[v]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="content">
        <div className="stats">
          {[
            { cls:"stat-0", num:counts.watchlist, label:"To Watch",  color:"#c084fc", emoji:"📋", delay:"0s" },
            { cls:"stat-1", num:counts.watching,  label:"Watching",  color:"#34d399", emoji:"▶️", delay:"0.1s" },
            { cls:"stat-2", num:counts.watched,   label:"Watched",   color:"#fb923c", emoji:"✅", delay:"0.2s" },
          ].map((s, i) => (
            <div key={i} className={`stat ${s.cls}`} style={{ animationDelay: s.delay }}>
              <div className="stat-num" style={{ color: s.color }}>{s.num}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-emoji">{s.emoji}</div>
            </div>
          ))}
        </div>

        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search" placeholder="Search movies or series..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <MovieList movies={filtered} onEdit={handleEdit} onDelete={deleteMovie} />
      </div>

      {showForm && <MovieForm initial={editingMovie} onSave={handleSave} onCancel={handleCancel} />}
    </div>
  );
  
}
