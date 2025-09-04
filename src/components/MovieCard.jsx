import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import styles from "./MovieCard.module.css";

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.some((f) => f.imdbID === movie.imdbID);

  return (
    <div className={styles.card}>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <div className={styles.actions}>
        <Link to={`/details/${movie.imdbID}`}>Detalhes</Link>
        <button onClick={() => toggleFavorite(movie)}>
          {isFavorite ? "Remover" : "Favoritar"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
