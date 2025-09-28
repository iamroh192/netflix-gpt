
import { addPopularMovies } from '../config/store/slices/movieSlice';
import { API_OPTIONS } from '../config/constants';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

const UseGetPopularMovies =  ()=>{
    const dispatch = useDispatch()

    const getPopularMovies = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/keyword/128/movies?include_adult=false&page=1', API_OPTIONS)
        const json = await data.json()
        dispatch(addPopularMovies(json.results))
    }

    useEffect(()=>{
        getPopularMovies()
    },[])
}

export default UseGetPopularMovies