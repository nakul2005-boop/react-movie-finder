import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Favourites from "./pages/Favourites";
import { useEffect, useState } from 'react';

function App(){ 
    const[favourites,setFavourites]=useState(()=>{
        const savedfavourites=localStorage.getItem("favourites")
        if(savedfavourites){
            return JSON.parse(savedfavourites)
        }
        return[];
    })

    useEffect(()=>{
        localStorage.setItem("favourites",JSON.stringify(favourites))},[favourites])

   
    return(
        
        <Routes>
            <Route path='/' element={<Home favourites={favourites} setFavourites={setFavourites}/>}/>
            <Route path='/movie/:id' element={<MovieDetails/>}/>
            <Route path='/favourites' element={<Favourites favourites={favourites} setFavourites={setFavourites}/>}/>
        </Routes>
    )
}
export default App
