export default function MovieCard({ title, genre, year, rating, isAdded, onAdd }) {
  return (
    <div className="movie-card">
      <div className="movie-card-top">
        <span className="genre-badge">{genre}</span>
        <span className="rating">⭐ {rating}</span>
      </div>

      <h3 className="movie-title">{title}</h3>
      <p className="movie-year">{year}</p>

      <button
        className={`btn ${isAdded ? "btn-added" : "btn-primary"}`}
        onClick={onAdd}
        disabled={isAdded}
      >
        {isAdded ? "✓ Added" : "+ Add to Watchlist"}
      </button>
    </div>
  );
}
