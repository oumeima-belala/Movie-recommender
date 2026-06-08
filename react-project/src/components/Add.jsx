import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import "./Add.css";
import axios from 'axios';
import Moviecard from "./Moviecard.jsx";

const Add = () => {
    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const query = searchParams.get("search");
        if (query) setSearch(query);
    }, [searchParams]);

    useEffect(() => {
        if (!search.trim()) {
            setMovies([]);
            return;
        }
         axios.get(`https://www.omdbapi.com/?s=${search}&apikey=bb101c5b`)
         .then((response) => {
             if (response.data.Search) {
                 setMovies(response.data.Search);
             } else {
                 setMovies([]);
             }
         })
         .catch((error) => {console.log(error)})
        },
[search]);

    return (
        <div className="add">
            <div className="container">
                <h2>Rechercher</h2>
                <div className="add-content">
                    <div className="input-container">
                        <input type="text"
                               placeholder="Rechercher un film, une série..."
                               value={search}
                               onChange={(e) => setSearch(e.target.value)}/>
                    </div>
                    { movies.length > 0 && (
                        <ul className="results">
                          {movies.map((movie) => (
                            <li key={movie.imdbID}><Moviecard movie={movie} /></li>
                          ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Add;