import React, { useContext } from "react";
import { MovieContext } from "../context/moviecontext";
import MovieCard from "../components/moviecard";

const Watchlist = () => {
  const { watchlist } = useContext(MovieContext);

  return (
    <div className="main">
      <div className="section-header">
        <h2 className="section-title">My Watchlist</h2>
        <p className="hero-sub">{watchlist.length} movies saved</p>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-watchlist">
          <p className="empty-msg">🎬 No movies saved yet!</p>
          <p className="empty-sub">Go to Home and save movies you want to watch.</p>
        </div>
      ) : (
        <div className="grid">
          {watchlist.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;