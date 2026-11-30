import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./components/MovieCard";
import Watchlist from "./components/Watchlist";
import GenreFilter from "./components/GenreFilter";
import Spinner from "./components/Spinner";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch movies once on mount
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get("/movies.json");
        // Small delay so the loading spinner is visible on a fast local fetch
        await new Promise((resolve) => setTimeout(resolve, 800));
        setMovies(response.data);
      } catch (err) {
        setError("Could not load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // Add a movie only if it is not already in the watchlist
  const addToWatchlist = (movie) => {
    setWatchlist((prev) =>
      prev.some((m) => m.id === movie.id) ? prev : [...prev, movie]
    );
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((m) => m.id !== id));
  };

  const isInWatchlist = (id) => watchlist.some((m) => m.id === id);

  // Fixed genre list ("Romance" has no movies, so it shows the empty state)
  const genres = ["All", "Action", "Comedy", "Drama", "Sci-Fi", "Horror", "Romance"];

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter((m) => m.genre === selectedGenre);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Watchlist</h1>
        <p>Browse movies and build your personal watchlist</p>
      </header>

      <main className="layout">
        <section className="movies-section">
          {loading ? (
            <Spinner />
          ) : error ? (
            <p className="message error">{error}</p>
          ) : (
            <>
              <GenreFilter
                genres={genres}
                selectedGenre={selectedGenre}
                onSelect={setSelectedGenre}
              />

              {filteredMovies.length === 0 ? (
                <p className="message">No movies found</p>
              ) : (
                <div className="movie-grid">
                  {filteredMovies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      title={movie.title}
                      genre={movie.genre}
                      year={movie.year}
                      rating={movie.rating}
                      isAdded={isInWatchlist(movie.id)}
                      onAdd={() => addToWatchlist(movie)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        <Watchlist movies={watchlist} onRemove={removeFromWatchlist} />
      </main>
    </div>
  );
}
