import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../utils/favorites";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    setFavorites(getFavorites());
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = (id) => {
    removeFavorite(id);
    loadFavorites();
  };

  return (
    <div>
      <h2>My Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorite movies yet 🎬</p>
      ) : (
        favorites.map((movie) => (
          <div key={movie.imdbID}>
            <MovieCard movie={movie} onFavoriteChange={loadFavorites} />
          
           </div>
        ))
      )}
    </div>
  );
};

export default Favorites;