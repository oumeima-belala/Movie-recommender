import { useNavigate } from "react-router-dom";
import "./Moviecard.css";
import { useGlobal } from "../context/GlobalContext";
import * as actions from "../context/ActionTypes";

const Moviecard = ({ movie, variant = "list" }) => {
  const navigate = useNavigate();
  const { watchlist, watched, moviesDispatch } = useGlobal();

  const storedMovie = watchlist.find((m) => m.imdbID === movie.imdbID);
  const storedWatched = watched.find((m) => m.imdbID === movie.imdbID);

  const handleAddToWatchlist = (e) => {
    e.stopPropagation();
    moviesDispatch({ type: actions.ADD_MOVIE_TO_WATCHLIST, payload: movie });
  };

  const handleAddToWatched = (e) => {
    e.stopPropagation();
    moviesDispatch({ type: actions.ADD_MOVIE_TO_WATCHED, payload: movie });
  };

  const handleMovieClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  if (variant === "poster") {
    return (
      <div className="card card-poster" onClick={handleMovieClick}>
        <div className="poster-wrapper">
          {movie.Poster ? (
            <img src={movie.Poster} alt={movie.Title} loading="lazy" />
          ) : (
            <div className="filter-poster" />
          )}
          <div className="card-overlay">
            <h3 className="overlay-title">{movie.Title}</h3>
            {movie.Year && <p className="overlay-year">{movie.Year}</p>}
            <div className="overlay-controls">
              <button
                className="btn"
                onClick={handleAddToWatchlist}
                disabled={storedMovie || storedWatched}
              >
                {storedMovie ? "✓ Liste" : "+ Liste"}
              </button>
              <button
                className="btn btn-outline"
                onClick={handleAddToWatched}
                disabled={storedWatched}
              >
                {storedWatched ? "✓ Vu" : "Marquer vu"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="poster-wrapper">
        {movie.Poster ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <div className="filter-poster" />
        )}
      </div>
      <div className="info">
        <div className="heading">
          <h3 className="title" onClick={handleMovieClick}>
            {movie.Title}
          </h3>
          {movie.Year ? <h4 className="date">{movie.Year}</h4> : "-"}
        </div>
        <div className="controls">
          <button
            className="btn"
            onClick={handleAddToWatchlist}
            disabled={storedMovie || storedWatched}
          >
            {storedMovie ? "In Watchlist" : "Add to Watchlist"}
          </button>
          <button className="btn" onClick={handleAddToWatched} disabled={storedWatched}>
            {storedWatched ? "Watched" : "Add to Watched"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Moviecard;
