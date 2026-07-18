import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { MovieContext } from "../context/moviecontext";

const Navbar = () => {
  const { watchlist } = useContext(MovieContext);
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">🎬 MovieZone</Link>
      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "nav-link active" : "nav-link"}>Home</Link>
        <Link to="/watchlist" className={location.pathname === "/watchlist" ? "nav-link active" : "nav-link"}>
          Watchlist {watchlist.length > 0 && <span className="nav-badge">{watchlist.length}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;