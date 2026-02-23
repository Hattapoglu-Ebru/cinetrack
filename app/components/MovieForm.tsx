import { useState, useEffect } from "react";
import type { Movie } from "../interfaces/movie";

const GENRES = ["Action","Comedy","Drama","Horror","Sci-Fi","Romance","Documentary","Animation","Crime","Thriller"];
const STATUSES = [
  { value: "watchlist", label: "📋 Want to Watch", color: "#c084fc", pastel: "rgba(192,132,252,0.18)", dark: "#e9d5ff" },
  { value: "watching",  label: "▶️ Watching",      color: "#34d399", pastel: "rgba(52,211,153,0.18)",  dark: "#a7f3d0" },
  { value: "watched",   label: "✅ Watched",        color: "#fb923c", pastel: "rgba(251,146,60,0.18)",  dark: "#fed7aa" },
];

interface Props {
  initial?: Movie | null;
  onSave: (data: Omit<Movie, "id">) => void;
  onCancel: () => void;
}

export default function MovieForm({ initial, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    title: "", type: "Movie" as Movie["type"],
    genre: "Drama", status: "watchlist" as Movie["status"],
    rating: 0, year: new Date().getFullYear(),
  });

  useEffect(() => {
    if (initial) setForm({ title: initial.title, type: initial.type, genre: initial.genre, status: initial.status, rating: initial.rating, year: initial.year });
  }, [initial]);

  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <div className="modal-title">{initial ? "✏️ Edit Entry" : "🎬 Add New"}</div>

        <div className="field">
          <label>Title</label>
          <input placeholder="Movie or series title..." value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        </div>

        <div className="row">
          <div className="field">
            <label>Type</label>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value as Movie["type"]})}>
              <option>Movie</option><option>Series</option>
            </select>
          </div>
          <div className="field">
            <label>Year</label>
            <input type="number" value={form.year} min={1900} max={2030} onChange={e => setForm({...form, year: +e.target.value})} />
          </div>
        </div>

        <div className="field">
          <label>Genre</label>
          <select value={form.genre} onChange={e => setForm({...form, genre: e.target.value})}>
            {GENRES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Status</label>
          <div className="status-picker">
            {STATUSES.map(s => (
              <button key={s.value} className="status-opt"
                onClick={() => setForm({...form, status: s.value as Movie["status"]})}
                style={{
                  background: form.status === s.value ? s.pastel : "rgba(255,255,255,0.04)",
                  borderColor: form.status === s.value ? s.color : "transparent",
                  color: form.status === s.value ? s.dark : "#4a5568",
                }}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>My Rating</label>
          <div style={{ display: "flex", gap: 4 }}>
            {[1,2,3,4,5].map(s => (
              <span key={s}
                onClick={() => setForm({...form, rating: s === form.rating ? 0 : s})}
                style={{ fontSize: 24, cursor: "pointer", filter: s <= form.rating ? "none" : "grayscale(1) opacity(0.2)", transition: "transform 0.15s", display: "inline-block" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.35)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              >⭐</span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-save" onClick={() => { if (form.title.trim()) onSave(form); }}>{initial ? "Update ✓" : "Add ✓"}</button>
        </div>
      </div>
    </div>
  );
}