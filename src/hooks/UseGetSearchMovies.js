import { API_OPTIONS } from "../config/constants"

const fetchSearchMovies = async (search) => {
    try {
        const data = await fetch(`https://api.themoviedb.org/3/search/movie?query=${search}`, API_OPTIONS) 
        const response = await data.json()
        return response?.results
    } catch (error) {
        console.error('Error fetching search results:', error)
    }
}

export default fetchSearchMovies
