import { useState } from 'react'
import './App.css'
import './styles.css'
import Header from './components/Header'
import MovieGrid from './components/MovieGrid'
import Footer from './components/Footer'
import Watchlist from './components/Watchlist'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import moviesData from './assets/movies.json'

function App() {

  const [movies, setMovies] = useState(moviesData);
  const [watchlist, setWatchlist] = useState([]);

  const toggleWatchlist = (movieId) => {
    //While setting watchlist check the previous state of watchlist to see if the previous state already includes the clicked movieId. If it does already have then create new prev state by filtering it out or removing that movieId out. If old state does not include then spread the old state and add the new movieId to that state.
    setWatchlist(prev => prev.includes(movieId) ? prev.filter(id => id !== movieId) : [...prev, movieId]);
  }

  // useEffect(() => {
  //   fetch("movies.json"
  //   .then(response => response.json())
  //   .then(data => setMovies(data))
  //   .catch(error => console.error('Error fetching movies:', error));
  // }, []);

  return (
    <>
      <div className="App">
        <div className="container">
          <Header />
          <Router>
            <nav>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/watchlist">Watchlist</Link>
                </li>
              </ul>
            </nav>

            <Routes>
              <Route path="/" element={<MovieGrid movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist} />} ></Route>
              <Route path="/watchlist" element={<Watchlist movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist}/>} ></Route>
            </Routes>
          </Router>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App
