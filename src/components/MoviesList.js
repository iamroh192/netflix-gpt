import React from 'react';
import MovieCard from './MovieCard';
import {MOVIE_IMAGE_URL} from '../config/constants'

function MoviesList({title,movies}) {
  return (
<div className='bg-black'>
    <h1 className="text-white text-2xl font-bold mb-3 pt-2">{title}</h1>
    <div className="flex overflow-x-scroll snap-x snap-mandatory">
        {movies.map((movie) => (
            <div key={movie.id} className=" none snap-start shrink-0">
                {movie.poster_path &&
                    <MovieCard 
                        poster_path={MOVIE_IMAGE_URL + movie.poster_path} 
                    />
                }
            </div>
        ))}
    </div>
</div>

  )
}

export default MoviesList