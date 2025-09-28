import { useSelector } from "react-redux"
import MoviesList from "./MoviesList"
import { selectSearchMovies,selectLanguage } from './../config/store/selectors';
import lang from "../config/languageConstants";

function GptMovieSuggestions() {
  const movieResults = useSelector(selectSearchMovies)
  const language = useSelector(selectLanguage)
  if(!movieResults.length) return;
  return (
    <div>
        <MoviesList title={lang[language].searchResults} movies={movieResults}/>
    </div>
  )
}

export default GptMovieSuggestions