import { Link } from "react-router-dom";
import "./MovieCard.css";
function MovieCard({movie,favourites,setFavourites,}){

    const isFavourite=favourites.some(
        (favourite)=>favourite.id===movie.id
    )

    function toggleFavorite(e){
        e.preventDefault()
        e.stopPropagation();
        if(isFavourite){
            setFavourites(favourites.filter((favourite)=>favourite.id!==movie.id))
        }
        else{
            setFavourites([...favourites,movie])
        }

    }


    return(
        <Link to={`/movie/${movie.id}`}>
            <div className="moviecard">
                <div className="poster">
                    <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt="Movie Poster"/>
                    <button className="favorite-btn"
                        onClick={toggleFavorite}>
                        {isFavourite ? "❤️" : "🤍"}
                    </button>
                </div>
                <div className="movie-info">
                    <h3>{movie.original_title}</h3>
                    <p>{movie.release_date}</p>
                </div>
            </div>
        </Link>
    )
}
export default MovieCard;
