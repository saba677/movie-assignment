import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/moviecontext";

const MovieCard = ({ movie }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useContext(MovieContext);
  const navigate = useNavigate();

  const IMG_BASE = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <div className="card-img-wrap">
        {movie.poster_path
          ? <img className="card-img" src={`${IMG_BASE}${movie.poster_path}`} alt={movie.title} />
          : <div className="card-no-img">No Image</div>
        }
        <div className="card-overlay">
          <span className="rating">⭐ {movie.vote_average?.toFixed(1)}</span>
          <button
            className={`wl-btn ${isInWatchlist(movie.id) ? "wl-active" : ""}`}
            onClick={e => {
              e.stopPropagation();
              isInWatchlist(movie.id)
                ? removeFromWatchlist(movie.id)
                : addToWatchlist(movie);
            }}
          >
            {isInWatchlist(movie.id) ? "✓ Saved" : "+ Save"}
          </button>
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-year">{movie.release_date?.slice(0, 4) || "N/A"}</p>
      </div>
    </div>
  );
};

export default MovieCard;