import { useEffect, useState } from "react";
import "../App.css";
import SearchMovie from "../components/SearchMovies";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

const apikey = import.meta.env.VITE_TMDB_API_KEY;
function Home({favourites,setFavourites}) {
    const [movies, setMovies] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    

    useEffect(() => {
        async function fetchPopularMovies() {
            setError("");
            setIsLoading(true);

            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/popular?api_key=${apikey}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movies");
                }

                const popularMovies = await response.json();
                setMovies(popularMovies.results);
            } catch (error) {
                setError("There was an error fetching the movies.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchPopularMovies();
    }, []);

    async function handleSearch(movieName) {
        setError("");
        setIsLoading(true);

        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${movieName}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch movies");
            }

            const searchResult = await response.json();

            setMovies(searchResult.results);
            setIsSearching(true);
            setSearchTerm(movieName);
        } catch (error) {
            setError("There was an error fetching the movies.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="app">
            <div className="navbar">
                <h1>Movie Finder</h1>
                <Link to="/favourites">
                    ❤️ Favorites
                </Link>
            </div>

            <SearchMovie handleOnClick={handleSearch} />

            <h2>
                {isSearching
                    ? `Search Results for "${searchTerm}"`
                    : "Trending Movies"}
            </h2>

            {isLoading ? (
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Loading...</p>
                </div>
            ) : error ? (
                <h2 className="error">{error}</h2>
            ) : isSearching && movies.length === 0 ? (
                <h2>{`No movies found for "${searchTerm}"`}</h2>
            ) : (
                <div className="moviegrid">
                    {movies.map((movie) => (
                        <MovieCard 
                            key={movie.id} 
                            movie={movie}
                            favourites={favourites}
                            setFavourites={setFavourites}/>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;