import { addFavorite, removeFavorite, getFavorites } from "../utils/favorites";
import { useState, useEffect } from "react";
<div className="movie-card"></div>
const MovieCard = ({ movie, onFavoriteChange }) => {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = getFavorites();
    setIsFav(favs.some((m) => m.imdbID === movie.imdbID));
  }, [movie.imdbID]);

  const toggleFavorite = () => {
    if (isFav) {
      removeFavorite(movie.imdbID);
      setIsFav(false);
    } else {
      addFavorite(movie);
      setIsFav(true);
    }

    if (onFavoriteChange) onFavoriteChange();
  };

  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} />

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      <button onClick={toggleFavorite}>
        {isFav ? "💔 Remove Favorite" : "❤️ Add to Favorites"}
      </button>
    </div>
  );
};

export default MovieCard;