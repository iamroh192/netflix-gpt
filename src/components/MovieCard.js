import React from 'react'

function MovieCard({poster_path}) {
  return (
    <div>
      <img alt='movie card' src={poster_path} className='w-28 mx-1'/>
      
    </div>
  )
}

export default MovieCard