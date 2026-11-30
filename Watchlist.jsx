export default function Watchlist({ movies, onRemove }) {
  return (
    <aside className="watchlist">
      <h2>
        My Watchlist <span className="count">{movies.length}</span>
      </h2>

      {movies.length === 0 ? (
        <p className="watchlist-empty">Your watchlist is empty. Add some movies!</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id} className="watchlist-item">
              <div>
                <strong>{movie.title}</strong>
                <span>
                  {movie.genre} · {movie.year} · ⭐ {movie.rating}
                </span>
              </div>
              <button className="btn btn-remove" onClick={() => onRemove(movie.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
