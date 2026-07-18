import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MovieProvider } from "./context/moviecontext";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import MovieDetail from "./pages/movieDetails";
import Watchlist from "./pages/Watchlist";
import "./App.css";

function App() {
  return (
    <MovieProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </Router>
    </MovieProvider>
  );
}

export default App;