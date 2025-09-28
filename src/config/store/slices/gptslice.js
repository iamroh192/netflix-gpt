import { createSlice } from "@reduxjs/toolkit";


const GptSlice = createSlice({
    name: 'gpt',
    initialState: {
        toggleBrowse:false,
        searchMovieString:''
    },
    reducers:{
        toggleBrowseAction:(state,action)=>{
            state.toggleBrowse = !state.toggleBrowse
        },
        searchMovieAction:(state,action)=>{
            state.searchMovieString = action.payload
        }
    }
})

export const {toggleBrowseAction,searchMovieAction} = GptSlice.actions

export default GptSlice.reducer