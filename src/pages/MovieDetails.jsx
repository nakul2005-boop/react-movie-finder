import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./MovieDetails.css";

const apikey = import.meta.env.VITE_TMDB_API_KEY;

function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        async function fetchMovieDetail() {
            setIsLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}?api_key=${apikey}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movie.");
                }

                const data = await response.json();
                setMovie(data);
            } catch (error) {
                setError("There was an error fetching the movie.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchMovieDetail();
    }, [id]);

    if (isLoading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    if (!movie) {
        return null;
    }

    return (
        <div className="detailpage">
            <button onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div>
                <img
                    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                    alt={movie.title}
                />
            </div>

            <div>
                <h2>{movie.title}</h2>
                <h3>📅 {movie.release_date}</h3>
                <h3>⭐ {movie.vote_average.toFixed(1)} / 10</h3>
                <h3>⏱ {movie.runtime} min</h3>
                <h3>
                    {movie.genres
                        .map((genre) => genre.name)
                        .join(" • ")}
                </h3>
            </div>

            <div>
                <h3>Overview</h3>
                <hr />
                <p>{movie.overview}</p>
            </div>
        </div>
    );
}

export default MovieDetails;