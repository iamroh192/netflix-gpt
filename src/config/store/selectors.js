
export const selectMovies = (state)=>state.movies
export const selectNowPlayingMovies = (store)=>store.movies.nowPlayingMovies;
export const selectTrailerVideoId = (store)=>store.movies.trailerVideoId;
export const selectPopularMovies = (store)=>store.movies.popularMovies;
export const selectTrendingMovies = (store)=>store.movies.trendingMovies;
export const selectSearchMovies = (store)=>store.movies.searchMovies;
export const selectToggleBrowse = (store)=>store.gpt.toggleBrowse;
export const selectSearchMovieString = (store)=>store.gpt.searchMovieString;
export const selectInitialState = (store)=>store.auth.initialState;
export const selectLanguage = (store)=>store.config.language;