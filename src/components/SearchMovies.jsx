import { useState } from "react";
import "./searchMovies.css";

function SearchMovie({handleOnClick}){
    const[moviename,setMovieName]=useState("")


    function handleSearch(e){
        e.preventDefault();
        handleOnClick(moviename);
        setMovieName("");
    }

    return(
        <div className="search" >
            <form onSubmit={handleSearch}>
                <input 
                    type="text"
                    placeholder="Enter Movie name"
                    value={moviename}
                    onChange={(e)=>setMovieName(e.target.value)}/>
                <button type="submit">
                    Search
                </button>
            </form>
        </div>
    )
}
export default SearchMovie;