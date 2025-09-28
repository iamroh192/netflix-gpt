import { createSlice } from "@reduxjs/toolkit";

const MoviesSlice = createSlice({
    name:'movie',
    initialState:{
        nowPlayingMovies:[],
        trailerVideoId:'',
        popularMovies:[],
        trendingMovies:[],
        searchMovies:[]
    },
    reducers:{
        addnowPlayingMovies :(state,action)=>{
            state.nowPlayingMovies = action.payload
        },
        
        addTrailervideo:(state,action)=>{
            state.trailerVideoId = action.payload
        },
        addPopularMovies:(state,action)=>{
            state.popularMovies = action.payload
        },
        addTrendingMovies:(state,action)=>{
            state.trendingMovies = action.payload
        },
        addSearchmovies:(state,action)=>{
            state.searchMovies = action.payload
        }
        
    }
})

export const {addnowPlayingMovies,addTrailervideo,addPopularMovies,addTrendingMovies,addSearchmovies} = MoviesSlice.actions;
export default MoviesSlice.reducer