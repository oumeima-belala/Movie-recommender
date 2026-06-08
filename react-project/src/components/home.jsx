import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import Moviecard from "./Moviecard.jsx";
import { useGlobal } from "../context/GlobalContext";
import * as actions from "../context/ActionTypes";
import { API_KEY, API_URL } from "../constants/api";
import { getHighResPoster } from "../utils/omdb";

const CATEGORIES = [
  { title: "Tendances", query: "avengers" },
  { title: "Action", query: "batman" },
  { title: "Science-Fiction", query: "star wars" },
  { title: "Fantastique", query: "harry potter" },
  { title: "Animation", query: "pixar" },
];

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { watchlist, watched, moviesDispatch } = useGlobal();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const results = await Promise.all(
          CATEGORIES.map(async (cat) => {
            const res = await axios.get(`${API_URL}?s=${cat.query}&apikey=${API_KEY}`);
            const movies = res.data.Search
              ? res.data.Search.filter((m) => m.Poster !== "N/A").slice(0, 12)
              : [];
            return { ...cat, movies };
          })
        );
        setCategories(results);

        const firstMovie = results[0]?.movies[0];
        if (firstMovie) {
          const detail = await axios.get(
            `${API_URL}?i=${firstMovie.imdbID}&apikey=${API_KEY}`
          );
          setFeatured(detail.data);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/add?search=${encodeURIComponent(search.trim())}`);
    }
  };

  const inWatchlist = featured && watchlist.find((m) => m.imdbID === featured.imdbID);
  const inWatched = featured && watched.find((m) => m.imdbID === featured.imdbID);

  if (loading) {
    return (
      <div className="home">
        <div className="home-loading">
          <div className="loading-spinner" />
          <p>Chargement des films...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {featured && featured.Poster !== "N/A" && (
        <section className="hero">
          <div
            className="hero-backdrop"
            style={{ backgroundImage: `url(${getHighResPoster(featured.Poster)})` }}
          />
          <div className="hero-content">
            <span className="hero-badge">À la une</span>
            <h1
              className="hero-title hero-title-link"
              onClick={() => navigate(`/movie/${featured.imdbID}`)}
            >
              {featured.Title}
            </h1>
            <div className="hero-meta">
              {featured.Year && <span className="hero-year">{featured.Year}</span>}
              {featured.Type && <span className="hero-type">{featured.Type}</span>}
              {featured.imdbRating && featured.imdbRating !== "N/A" && (
                <span className="hero-rating">
                  <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  {featured.imdbRating}
                </span>
              )}
            </div>
            {featured.Plot && featured.Plot !== "N/A" && (
              <p className="hero-plot">{featured.Plot}</p>
            )}
            <div className="hero-actions">
              <button
                className="btn btn-primary"
                disabled={inWatchlist || inWatched}
                onClick={() =>
                  moviesDispatch({ type: actions.ADD_MOVIE_TO_WATCHLIST, payload: featured })
                }
              >
                {inWatchlist ? "✓ Dans ma liste" : "+ Ma liste"}
              </button>
              <button
                className="btn btn-secondary"
                disabled={inWatched}
                onClick={() =>
                  moviesDispatch({ type: actions.ADD_MOVIE_TO_WATCHED, payload: featured })
                }
              >
                {inWatched ? "✓ Déjà vu" : "Marquer comme vu"}
              </button>
            </div>
          </div>
        </section>
      )}

      <form className="home-search" onSubmit={handleSearch}>
        <div className="home-search-inner">
          <svg className="home-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            placeholder="Rechercher un film, une série..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </form>

      {categories.map(
        (cat) =>
          cat.movies.length > 0 && (
            <section className="movie-row" key={cat.title}>
              <div className="movie-row-header">
                <h2 className="movie-row-title">{cat.title}</h2>
                <span className="movie-row-count">{cat.movies.length} titres</span>
              </div>
              <ul className="movie-row-scroll">
                {cat.movies.map((movie) => (
                  <li key={movie.imdbID}>
                    <Moviecard movie={movie} variant="poster" />
                  </li>
                ))}
              </ul>
            </section>
          )
      )}
    </div>
  );
};

export default Home;
