const KEY = "favorites";

export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const addFavorite = (movie) => {
  const favorites = getFavorites();

  const exists = favorites.some(
    (item) => item.imdbID === movie.imdbID
  );

  if (!exists) {
    favorites.push(movie);

    localStorage.setItem(
      KEY,
      JSON.stringify(favorites)
    );

    console.log("Saved:", favorites);
  }
};

export const removeFavorite = (id) => {
  const updated = getFavorites().filter(
    (movie) => movie.imdbID !== id
  );

  localStorage.setItem(
    KEY,
    JSON.stringify(updated)
  );
};