import { Constants } from "../core/constants";

import React from 'react'

function MovieCard({ movie, onSelect }) {
  return (
    <div className="movie-card" onClick={() => onSelect(movie)}>
      <img src={`${Constants.imageUrl}${movie.poster_path}`}
        alt={movie.title} onError={(e) => { e.target.src = "https://iqrealestate.ch/wp-content/uploads/2018/10/placeholder.jpg" }} />
      <div className="movie-title">{movie.title}</div>
    </div>
  )
}

export default MovieCard