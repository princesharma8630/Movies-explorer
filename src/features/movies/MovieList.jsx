import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTrendingMovies } from "./moviesSlice";
import "./moviesList.css"

const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getTrendingMovies());
  }, [dispatch]);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="movie-list">
      <h1>🔥 Trending Movies</h1>
      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={
                movie.poster_path
                  ? `${IMG_BASE_URL}${movie.poster_path}`
                  : "https://via.placeholder.com/500x750?text=No+Image"
              }
              alt={movie.title}
            />

            <div className="movie-info">
              <h2>{movie.title}</h2>
              <p>{movie.release_date || "Unknown Date"}</p>

              <div className="rating">
                <span>⭐</span>
                <span>{movie.vote_average.toFixed(1)}</span>
                <span>({movie.vote_count})</span>
              </div>

              <p className="overview">
                {movie.overview || "No description available."}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
