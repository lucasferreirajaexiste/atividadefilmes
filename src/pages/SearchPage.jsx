import { useState, useEffect } from "react";
import { searchMovies } from "../services/omdbApi";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import styles from "./SearchPage.module.css";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError("");
    searchMovies(query, page)
      .then((data) => {
        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalPages(Math.ceil(data.totalResults / 10));
        } else {
          setMovies([]);
          setError(data.Error || "Nenhum resultado encontrado.");
        }
      })
      .catch(() => setError("Erro ao buscar filmes."))
      .finally(() => setLoading(false));
  }, [query, page]);

  return (
    <div>
      <input
        className={styles.searchInput}
        type="text"
        placeholder="Buscar filmes..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />
      {loading && <p>Carregando...</p>}
      {error && <p>{error}</p>}
      <div className={styles.grid}>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
      {movies.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}

export default SearchPage;
