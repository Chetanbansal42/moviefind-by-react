import React from 'react'
import MovieCard from '../Components/MovieCard'
import { useState,useEffect } from 'react'
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css"
  

function Home() {
    const [SearchQuery,setSearchQuery]=useState("") 
    const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
     loadPopularMovies();
  }, []);

    
   const handlesearch = async (e) => {
    e.preventDefault();
    if (!SearchQuery.trim()) return
    if (loading) return

    setLoading(true)
    try {
        const searchResults = await searchMovies(SearchQuery)
        setMovies(searchResults)
        setError(null)
    } catch (err) {
        console.log(err)
        setError("Failed to search movies...")
    } finally {
        setLoading(false)
    }
  };
  return (
    <div className='home'>
        <form onSubmit={handlesearch} className='search-form'>
            <input type="text" placeholder='search for movie'
             value={SearchQuery}
             onChange={(e)=>setSearchQuery(e.target.value)}
            className='search-input'/>
             <button type="submit" className='search-button'>SEARCH</button>
        </form>
     
         {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}

    </div>
  )
}

export default Home
