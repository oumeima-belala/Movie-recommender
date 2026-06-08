import { useGlobal } from "../context/GlobalContext";
import * as actions from "../context/ActionTypes";
import "./Moviecard.css";

const Watchlist = () => {
    const { watchlist, watched, moviesDispatch } = useGlobal();

    const handleRemove = (movie) => {
        moviesDispatch({ type: actions.REMOVE_MOVIE_FROM_WATCHLIST, payload: movie });
    }

    const handleMoveToWatched = (movie) => {
        moviesDispatch({ type: actions.MOVE_TO_WATCHED, payload: movie });
    }

    return (
        <div className="watchlist">
            <div className="container">
                <h2>Ma liste</h2>
                {watchlist.length > 0 ? (
                    <ul className="results">
                        {watchlist.map((movie) => (
                            <li key={movie.imdbID}>
                                <div className="card small">
                                    <div className="poster-wrapper">
                                        {movie.Poster ? (
                                            <img src={movie.Poster} alt={movie.Title} />
                                        ) : (
                                            <div className="filter-poster"></div>
                                        )}
                                    </div>
                                    <div className="info">
                                        <div className="heading">
                                            <h3 className="title">{movie.Title}</h3>
                                            {movie.Year ? <h4 className="date">{movie.Year}</h4> : "-"}
                                        </div>
                                        <div className="controls">
                                            <button className="btn" onClick={() => handleMoveToWatched(movie)} disabled={watched.find((m) => m.imdbID === movie.imdbID)}>
                                                {watched.find((m) => m.imdbID === movie.imdbID) ? "Watched" : "Add to Watched"}
                                            </button>
                                            <button className="btn" onClick={() => handleRemove(movie)}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucun film dans votre liste pour le moment.</p>
                )}
            </div>
        </div>
    );
};

export default Watchlist;