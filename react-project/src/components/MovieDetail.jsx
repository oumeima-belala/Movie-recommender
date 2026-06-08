import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./MovieDetail.css";
import Moviecard from "./Moviecard.jsx";
import { useGlobal } from "../context/GlobalContext";
import * as actions from "../context/ActionTypes";
import { RECOMMEND_URL } from "../constants/api";
import { fetchMovieByImdbId, fetchMovieByTitle, getHighResPoster } from "../utils/omdb";

const MovieDetail = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const { watchlist, watched, moviesDispatch } = useGlobal();

  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recsLoading, setRecsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMovieByImdbId(imdbID);
        if (!data) {
          setError("Film introuvable.");
          return;
        }
        setMovie(data);
      } catch {
        setError("Erreur lors du chargement du film.");
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [imdbID]);

  useEffect(() => {
    if (!movie) return;

    const loadRecommendations = async () => {
      setRecsLoading(true);
      setRecommendations([]);
      try {
        const res = await axios.post(RECOMMEND_URL, { title: movie.Title });
        const titles = res.data.recommendations || [];

        const movies = await Promise.all(
          titles.map((title) => fetchMovieByTitle(title))
        );
        setRecommendations(movies.filter(Boolean));
      } catch {
        setRecommendations([]);
      } finally {
        setRecsLoading(false);
      }
    };
    loadRecommendations();
  }, [movie]);

  const inWatchlist = movie && watchlist.find((m) => m.imdbID === movie.imdbID);
  const inWatched = movie && watched.find((m) => m.imdbID === movie.imdbID);

  if (loading) {
    return (
      <div className="movie-detail">
        <div className="detail-loading">
          <div className="loading-spinner" />
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-detail">
        <div className="detail-error">
          <p>{error || "Film introuvable."}</p>
          <button className="btn" onClick={() => navigate("/")}>
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <section className="detail-hero">
        {movie.Poster && movie.Poster !== "N/A" && (
          <div
            className="detail-backdrop"
            style={{ backgroundImage: `url(${getHighResPoster(movie.Poster)})` }}
          />
        )}
        <div className="detail-hero-content container">
          <button className="detail-back" onClick={() => navigate(-1)}>
            ← Retour
          </button>

          <div className="detail-main">
            <div className="detail-poster">
              {movie.Poster && movie.Poster !== "N/A" ? (
                <img src={getHighResPoster(movie.Poster)} alt={movie.Title} />
              ) : (
                <div className="detail-poster-placeholder" />
              )}
            </div>

            <div className="detail-info">
              <h1 className="detail-title">{movie.Title}</h1>

              <div className="detail-meta">
                {movie.Year && <span>{movie.Year}</span>}
                {movie.Runtime && movie.Runtime !== "N/A" && (
                  <>
                    <span className="meta-dot">•</span>
                    <span>{movie.Runtime}</span>
                  </>
                )}
                {movie.Rated && movie.Rated !== "N/A" && (
                  <>
                    <span className="meta-dot">•</span>
                    <span className="detail-rated">{movie.Rated}</span>
                  </>
                )}
                {movie.imdbRating && movie.imdbRating !== "N/A" && (
                  <>
                    <span className="meta-dot">•</span>
                    <span className="detail-rating">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {movie.imdbRating}/10
                    </span>
                  </>
                )}
              </div>

              {movie.Genre && movie.Genre !== "N/A" && (
                <p className="detail-genre">{movie.Genre}</p>
              )}

              {movie.Plot && movie.Plot !== "N/A" && (
                <p className="detail-plot">{movie.Plot}</p>
              )}

              <div className="detail-facts">
                {movie.Director && movie.Director !== "N/A" && (
                  <div className="fact">
                    <span className="fact-label">Réalisateur</span>
                    <span className="fact-value">{movie.Director}</span>
                  </div>
                )}
                {movie.Actors && movie.Actors !== "N/A" && (
                  <div className="fact">
                    <span className="fact-label">Acteurs</span>
                    <span className="fact-value">{movie.Actors}</span>
                  </div>
                )}
                {movie.Writer && movie.Writer !== "N/A" && (
                  <div className="fact">
                    <span className="fact-label">Scénario</span>
                    <span className="fact-value">{movie.Writer}</span>
                  </div>
                )}
                {movie.Released && movie.Released !== "N/A" && (
                  <div className="fact">
                    <span className="fact-label">Sortie</span>
                    <span className="fact-value">{movie.Released}</span>
                  </div>
                )}
                {movie.BoxOffice && movie.BoxOffice !== "N/A" && (
                  <div className="fact">
                    <span className="fact-label">Box Office</span>
                    <span className="fact-value">{movie.BoxOffice}</span>
                  </div>
                )}
              </div>

              <div className="detail-actions">
                <button
                  className="btn btn-primary"
                  disabled={inWatchlist || inWatched}
                  onClick={() =>
                    moviesDispatch({
                      type: actions.ADD_MOVIE_TO_WATCHLIST,
                      payload: movie,
                    })
                  }
                >
                  {inWatchlist ? "✓ Dans ma liste" : "+ Ma liste"}
                </button>
                <button
                  className="btn btn-secondary"
                  disabled={inWatched}
                  onClick={() =>
                    moviesDispatch({
                      type: actions.ADD_MOVIE_TO_WATCHED,
                      payload: movie,
                    })
                  }
                >
                  {inWatched ? "✓ Déjà vu" : "Marquer comme vu"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-recommendations">
        <div className="container">
          <h2 className="detail-section-title">Films similaires</h2>
          {recsLoading ? (
            <div className="recs-loading">
              <div className="loading-spinner" />
              <p>Recherche de recommandations...</p>
            </div>
          ) : recommendations.length > 0 ? (
            <ul className="detail-recs-scroll">
              {recommendations.map((rec) => (
                <li key={rec.imdbID}>
                  <Moviecard movie={rec} variant="poster" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="recs-empty">
              Aucune recommandation disponible pour ce film.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default MovieDetail;
