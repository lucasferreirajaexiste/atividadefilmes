import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/omdbApi";
import styles from "./DetailsPage.module.css";

function DetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovieDetails(id)
      .then((data) => {
        if (data.Response === "True") setMovie(data);
        else setError(data.Error);
      })
      .catch(() => setError("Erro ao carregar detalhes."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  return (
    movie && (
      <div className={styles.details}>
        <img src={movie.Poster} alt={movie.Title} />
        <div>
          <h2>{movie.Title} ({movie.Year})</h2>
          <p><b>Diretor:</b> {movie.Director}</p>
          <p><b>Elenco:</b> {movie.Actors}</p>
          <p><b>Gênero:</b> {movie.Genre}</p>
          <p><b>Avaliação:</b> {movie.imdbRating}</p>
          <p>{movie.Plot}</p>
        </div>
      </div>
    )
  );
}

export default DetailsPage;
