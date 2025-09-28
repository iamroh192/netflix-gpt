import { useSelector } from "react-redux"
import MoviesList from "./MoviesList"
import { selectMovies } from "../config/store/selectors"
import lang from "../config/languageConstants"
import { selectLanguage } from "../config/store/selectors"

const SecondaryContainer = ()=>{
    const movies = useSelector(selectMovies)
    const language = useSelector(selectLanguage)
    if (!movies) return null;    
    return(
        <div className="-mt-24 relative z-50">
            <MoviesList title = {lang[language].nowPlaying} movies={movies.nowPlayingMovies}/>
            <MoviesList title = {lang[language].Trending} movies={movies.trendingMovies}/>
            <MoviesList title = {lang[language].Popular} movies={movies.popularMovies}/>
            <MoviesList title = {lang[language].Horror} movies={movies.nowPlayingMovies}/>
        </div> 
    )
}

export default SecondaryContainer