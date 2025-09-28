import GptSearchBar from "./GptSearchBar"
import GptMovieSuggestions from "./GptMovieSuggestions"
function GPTSearch() {

  return (
    <div>
        <GptSearchBar />
        <div className="relative top-40">
            <GptMovieSuggestions />
        </div>
    </div>
  )
}

export default GPTSearch