import React, { useState, useEffect } from 'react'
import '../styles.css'
import moviesData from '../assets/movies.json'
import MovieCard from './MovieCard'

export default function MovieGrid() {

  const [movies, setMovies] = useState(moviesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("All");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  }

  const handleGenreChange = (e) => {
    setGenre(e.target.value);
  }

  const handleRatingChange = (e) => {
    setRating(e.target.value);
  }

  const matchesGenre = (movie, genre) => {
    return genre === "All Genres" || movie.genre.toLowerCase() === genre.toLowerCase();
  }

  const matchesSearchTerm = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  }

  const matchesRating = (movie, rating) => {
    switch(rating) {
      case 'All':
        return true;

      case 'Good':
        return movie.rating >= 8;

      case 'Ok':
        return movie.rating >= 5 && movie.rating < 8;

      case 'Bad':
        return movie.rating < 5;

        default:
          return false;
    }
  }

  const filteredMovies = movies.filter((movie) => 
    matchesGenre(movie, genre) &&
    matchesRating(movie, rating) &&
    matchesSearchTerm(movie, searchTerm)
  );



  // useEffect(() => {
  //   fetch("movies.json"
  //   .then(response => response.json())
  //   .then(data => setMovies(data))
  //   .catch(error => console.error('Error fetching movies:', error));
  // }, []);

  return (
    <>
      <input type="text" className="search-input" value={searchTerm} onChange={handleSearchChange} placeholder="Search movies..."/>
      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select className="filter-dropdown" value={genre} onChange={handleGenreChange}>
            <option value="All Genre">All Genres</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Horror">Horror</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Rating</label>
          <select className="filter-dropdown" value={rating} onChange={handleRatingChange}>
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>
      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id}></MovieCard>
        ))}
      </div>
    </>
  )
}

