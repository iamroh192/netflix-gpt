import React from 'react'
import UseGetMoviewTrailer from '../hooks/UseFetchTrailer'
import { useSelector } from 'react-redux'
import { selectTrailerVideoId } from '../config/store/selectors'

function VideoBackground({id}) {
    const trailerKey = useSelector(selectTrailerVideoId)
    UseGetMoviewTrailer(id)
  return (
    <div>
        <iframe 
            className='w-screen h-screen aspect-video'
            src={`https://www.youtube.com/embed/` + trailerKey + '?autoplay=1&mute=1&controls=0&fs=1&modestbranding=1&rel=0&showinfo=0&disablekb=1'}
            title="YouTube video player" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin">
        </iframe>
    </div>
  )
}

export default VideoBackground