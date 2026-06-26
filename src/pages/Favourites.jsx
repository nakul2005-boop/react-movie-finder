import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";
function Favorites({favourites,setFavourites}) {



    if (favourites.length === 0) {
        return (
            <div className="app">
                <Link to="/">🏠 Home</Link>
                <h1>❤️ Favourite Movies</h1>
                <h2>No favourite movies yet.</h2>
            </div>
        );
    }
    return (
        <div className="app">
            <Link to="/">🏠 Home</Link>
            <h1>❤️ Favorite Movies</h1>
            <div className="moviegrid">
                    {favourites.map((movie) => (
                        <MovieCard 
                            key={movie.id} 
                            movie={movie}
                            favourites={favourites}
                            setFavourites={setFavourites}
                        />
                    ))}
            </div>
        </div>
    );
}

export default Favorites;