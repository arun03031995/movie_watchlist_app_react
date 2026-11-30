# Movie Watchlist (React + Vite)

## Run it
```bash
npm install
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173).

## Structure
```
public/movies.json          # local movie data, fetched with Axios
src/App.jsx                 # state: movies, watchlist, selectedGenre, loading
src/components/MovieCard.jsx
src/components/Watchlist.jsx
src/components/GenreFilter.jsx
src/components/Spinner.jsx
src/App.css
```

## How each requirement is met
- **MovieCard**: takes `title`, `genre`, `year`, `rating` as props and renders them in a styled card.
- **Watchlist state**: `useState([])` in `App`; "Add to Watchlist" calls `addToWatchlist(movie)`.
- **No duplicates**: `addToWatchlist` checks `prev.some(m => m.id === movie.id)`. The card gets `isAdded`, so the button shows "✓ Added" and is disabled.
- **Watchlist component**: lists the added movies, each with a "Remove" button that filters it out by `id`.
- **Fetching**: `useEffect` + `axios.get("/movies.json")`, with a spinner shown while `loading` is true (plus an error message if the fetch fails).
- **Genre filter**: `selectedGenre` state; buttons for All, Action, Comedy, Drama, Sci-Fi, Horror and Romance.
- **Empty state**: "No movies found" is rendered when the filtered list is empty. Click **Romance** to see it, since there are no romance movies in the data.
