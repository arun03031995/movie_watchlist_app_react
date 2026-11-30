export default function GenreFilter({ genres, selectedGenre, onSelect }) {
  return (
    <div className="genre-filter">
      {genres.map((genre) => (
        <button
          key={genre}
          className={`filter-btn ${selectedGenre === genre ? "active" : ""}`}
          onClick={() => onSelect(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
