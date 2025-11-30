import React,{useState} from "react";
import {movies} from "./components/Movies"
import {genres} from "./components/Genres"
import GenreFilter from "./components/GenreFilter";
import MovieList from "./components/MovieList";
import "./App.css";

function App(){

    const [selectedGenre,setSelectedGenre]=useState("");

   const filteredMovies=selectedGenre==="" ? movies :movies.filter((movie)=>movie.genre===selectedGenre);

    return(
     <div className="app">
        <h1>Movie Library</h1>
        <GenreFilter genres={genres} setSelectedGenre={setSelectedGenre}/>

        <MovieList movies={filteredMovies}/>
     </div>
    )
}

export default App;