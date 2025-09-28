import { useSelector } from "react-redux"
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";
import { selectNowPlayingMovies } from './../config/store/selectors';

const MainContainer = ()=>{

    const movies = useSelector(selectNowPlayingMovies)
    if(!movies.length) return null;
    const mainMovie = movies[0]
    const {original_title,overview,id} = mainMovie
    return(
        <div>
            <VideoTitle title={original_title} description={overview} />
            <VideoBackground id={id} />
        </div>
    )
}

export default MainContainer