import Header from './Header';
import MainContainer from './MainContainer';
import SecondaryContainer from './SecondaryContainer';
import UseNowPlayingMovies from '../hooks/UseNowPlayingMovies';
import UseGetPopularMovies from '../hooks/UseGetPopularmovies'
import UseGetTrendingMovies from '../hooks/UseGetTrendingMovies'
import GPTSearch from './GPTSearch';
import { useSelector } from 'react-redux';
import { selectToggleBrowse } from './../config/store/selectors';


const Browse = ()=>{
    const toggleBrowse = useSelector(selectToggleBrowse)
    UseNowPlayingMovies()
    UseGetPopularMovies()
    UseGetTrendingMovies()

    return(
        <div>
            <Header />
            {toggleBrowse ?(
                <GPTSearch />):
                <div className='relative'>
                    <MainContainer />
                    <SecondaryContainer />
                </div>
            }
        </div>
    )
} 

export default Browse