import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice'
import movieSlice from './slices/movieSlice'
import gptSlice from './slices/gptslice'
import configSlice from './slices/configSlice'

const appStore = configureStore({
    reducer: {
        auth: authReducer,
        movies: movieSlice,
        gpt: gptSlice,
        config:configSlice
    }
})

export default appStore