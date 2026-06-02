import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFavorite } from "../utils/favorites";

const API_KEY = "8b2506ba"; // Replace with your OMDB API key

function MovieList() {
  const [search, setSearch] = useState("avengers");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchMovies = async (query) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("avengers");
  }, []);

  const handleSearch = () => {
    if (search.trim() !== "") {
      fetchMovies(search);
    }
  };

  const handleFavorite = (movie, e) => {
    e.stopPropagation();

    addFavorite(movie);

    window.dispatchEvent(
      new Event("favoritesUpdated")
    );

    alert("Added to Favorites");
  };

  return (
    <div className="container">
      <h1>🎬 Movie Search</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="movie-card"
              onClick={() =>
                navigate(`/movie/${movie.imdbID}`)
              }
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450"
                }
                alt={movie.Title}
              />

              <h3>{movie.Title}</h3>

              <p>{movie.Year}</p>

              <button
                onClick={(e) =>
                  handleFavorite(movie, e)
                }
              >
                ❤️ Favorite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieList;