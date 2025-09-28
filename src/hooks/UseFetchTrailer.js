
import { useDispatch } from "react-redux"
import {addTrailervideo} from '../config/store/slices/movieSlice'
import { API_OPTIONS } from '../config/constants'
import { useEffect } from "react"

const UseGetMoviewTrailer = (id)=>{
    const dispatch = useDispatch()
    const GetMoviewTrailer = async ()=>{
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos`,API_OPTIONS)
        const data = await response.json()
        const trailers = data.results.filter((result)=>result.type==="Trailer")
        const trailer = trailers.length?trailers[0]:data.results[0]
        // const {key} = trailer
        dispatch(addTrailervideo(trailer.key))
    }

    useEffect(()=>{
        GetMoviewTrailer()
    },[])
}

export default UseGetMoviewTrailer