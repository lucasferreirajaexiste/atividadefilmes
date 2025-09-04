import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import styles from "./FavoritesPage.module.css";

function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div>
      <h2>Meus Favoritos</h2>
      {favorites.length === 0 ? (
        <p>Nenhum favorito adicionado.</p>
      ) : (
        <div className={styles.grid}>
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
