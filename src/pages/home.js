import React, { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "../components/moviecard";
import Loader from "../components/loader";

const API_KEY = "2dca580c2a14b55200e784d157207b4d";
const BASE_URL = "https://api.themoviedb.org/3";

const GENRES = [
  { id: "", name: "All" },
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
  { id: 16, name: "Animation" },
];

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("popularity.desc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (p = 1) => {
    setLoading(true);
    setError("");
    try {
      let url;
      if (query.trim()) {
        url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${p}`;
      } else {
        url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=${sort}&page=${p}${genre ? `&with_genres=${genre}` : ""}`;
      }
      const res = await axios.get(url);
      setMovies(res.data.results || []);
      setTotalPages(Math.min(res.data.total_pages || 1, 20));
      setPage(p);
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  useEffect(() => { fetchMovies(1); }, [genre, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a movie name!");
      return;
    }
    setError("");
    fetchMovies(1);
  };

  return (
    <div>
      <div className="hero">
        <h1 className="hero-title">Find Your Next <span className="accent">Favorite Film</span></h1>
        <p className="hero-sub">Discover, explore & save movies you love</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="search-input"
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={e => { setQuery(e.target.value); setError(""); }}
          />
          <button className="search-btn" type="submit">Search</button>
        </form>
        {error && <p className="error-msg">{error}</p>}
      </div>

      <div className="main">
        <div className="filters">
          <div className="genre-pills">
            {GENRES.map(g => (
              <button
                key={g.id}
                className={`pill ${genre === g.id ? "pill-active" : ""}`}
                onClick={() => { setGenre(g.id); setQuery(""); setError(""); }}
              >
                {g.name}
              </button>
            ))}
          </div>
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popularity.desc">Most Popular</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="release_date.desc">Newest</option>
            <option value="revenue.desc">Highest Grossing</option>
          </select>
        </div>

        {loading ? <Loader /> : (
          <div className="grid">
            {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        )}

        {!loading && totalPages > 1 && (
          <div className="pagination">
            <button className="page-btn" disabled={page === 1} onClick={() => fetchMovies(page - 1)}>← Prev</button>
            <span className="page-info">Page {page} of {totalPages}</span>
            <button className="page-btn" disabled={page === totalPages} onClick={() => fetchMovies(page + 1)}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;