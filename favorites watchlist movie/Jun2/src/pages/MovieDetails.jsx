import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
<div className="movie-details"></div>
const API_KEY = "8b2506ba"; // replace this with your real key

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );

        const data = await response.json();

        if (data.Response === "False") {
          setError(data.Error);
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch (err) {
        setError("Failed to fetch movie details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMovie();
  }, [id]);

  if (loading) return <h2>Loading movie details...</h2>;

  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  if (!movie) return <h2>No movie found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.Title}</h1>

      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        alt={movie.Title}
        style={{ width: "250px", borderRadius: "10px" }}
      />

      <p><b>Year:</b> {movie.Year}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Rating:</b> {movie.imdbRating}</p>
      <p><b>Runtime:</b> {movie.Runtime}</p>
      <p><b>Language:</b> {movie.Language}</p>

      <p style={{ marginTop: "10px" }}>
        <b>Plot:</b> {movie.Plot}
      </p>
    </div>
  );
};

export default MovieDetails;