import React from 'react'
import '../styles.css'
import MovieCard from './MovieCard'

export default function Watchlist({movies, watchlist, toggleWatchlist}) {
    return(
        <>
        <h1 className="title">
            {watchlist.length > 0 ? 'Your Watchlist' : 'Watchlist empty!'}
        </h1>
        <div className="watchlist">
            {
                watchlist.map(id => {
                    const movie = movies.find(movie => movie.id === id)
                    return <MovieCard key={id} movie={movie} toggleWatchlist={toggleWatchlist} isWatchlisted={true} ></MovieCard>
                })
            }
        </div>
        </>
    )
}