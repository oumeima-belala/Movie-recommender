import { useGlobal } from "../context/GlobalContext";
import * as actions from "../context/ActionTypes";
import "./Moviecard.css";

const Watched = () => {
    const { watched, moviesDispatch } = useGlobal();

    const handleRemove = (movie) => {
        moviesDispatch({ type: actions.REMOVE_MOVIE_FROM_WATCHED, payload: movie });
    }

    return (
        <div className="watched">
            <div className="container">
                <h2>Films vus</h2>
                {watched.length > 0 ? (
                    <ul className="results">
                        {watched.map((movie) => (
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
                                            <button className="btn" onClick={() => handleRemove(movie)}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucun film marqué comme vu.</p>
                )}
            </div>
        </div>
    );
};

export default Watched;