import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { MovieContext } from "../context/moviecontext";
import Loader from "../components/loader";

const API_KEY = "2dca580c2a14b55200e784d157207b4d";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useContext(MovieContext);
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
        setMovie(res.data);
        const vidRes = await axios.get(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`);
        const t = (vidRes.data.results || []).find(v => v.type === "Trailer" && v.site === "YouTube");
        if (t) setTrailer(t.key);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    fetchMovie();
  }, [id]);

  if (loading) return <Loader />;
  if (!movie) return <p style={{color:"#fff", textAlign:"center", padding:"4rem"}}>Movie not found!</p>;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-content">
        <div className="detail-left">
          {movie.poster_path
            ? <img className="detail-poster" src={`${IMG_BASE}${movie.poster_path}`} alt={movie.title} />
            : <div className="card-no-img">No Image</div>
          }
        </div>
        <div className="detail-right">
          <h1 className="detail-title">{movie.title}</h1>
          <div className="modal-meta">
            <span className="meta-badge">⭐ {movie.vote_average?.toFixed(1)}</span>
            <span className="meta-badge">📅 {movie.release_date?.slice(0, 4)}</span>
            <span className="meta-badge">⏱ {movie.runtime} min</span>
            {movie.adult && <span className="meta-badge red">18+</span>}
          </div>
          <div className="genres-wrap">
            {movie.genres?.map(g => (
              <span key={g.id} className="genre-tag">{g.name}</span>
            ))}
          </div>
          <p className="detail-overview">{movie.overview || "No description available."}</p>
          <button
            className={`modal-wl-btn ${isInWatchlist(movie.id) ? "saved" : ""}`}
            onClick={() => isInWatchlist(movie.id) ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
          >
            {isInWatchlist(movie.id) ? "✓ Saved to Watchlist" : "+ Add to Watchlist"}
          </button>

          {trailer && (
            <div className="trailer-wrap">
              <h4 className="trailer-label">Trailer</h4>
              <div className="trailer-frame">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer}`}
                  title="Trailer"
                  allowFullScreen
                  frameBorder="0"
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;