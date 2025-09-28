
import { addnowPlayingMovies } from '../config/store/slices/movieSlice';
import { API_OPTIONS } from '../config/constants';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

const UseNowPlayingMovies =  ()=>{
    const dispatch = useDispatch()

    const getNowPlayingMovies = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1', API_OPTIONS)
        const json = await data.json()
        dispatch(addnowPlayingMovies(json.results))
    }

    useEffect(()=>{
        getNowPlayingMovies()
    },[])
}

export default UseNowPlayingMovies