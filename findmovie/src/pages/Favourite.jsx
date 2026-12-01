import React from 'react'
import "../css/Favourite.css"
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../Components/MovieCard";

const Favourite = () => {
  
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
  
  
  return (
    <div className="favorites-empty">
      <h3>No Favourite Movies Yet</h3>
      <p>Start adding to your favourites and they will appear here</p>
    </div>
  )
}

export default Favourite
