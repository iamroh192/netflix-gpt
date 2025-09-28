import { useDispatch, useSelector } from 'react-redux'
import lang from '../config/languageConstants'
import openAI from '../config/openAI'
import { useRef } from 'react'
import { searchMovieAction } from '../config/store/slices/gptslice'
import fetchSearchMovies from '../hooks/UseGetSearchMovies'
import { addSearchmovies } from '../config/store/slices/movieSlice'
import { selectLanguage } from '../config/store/selectors'
function GptSearchBar() {
    const dispatch = useDispatch()
    const language = useSelector(selectLanguage)
    const inputSearch = useRef(null)
    const handleGptSearch = async ()=>{
        // const completion = await openAI.chat.completions.create({
        //     model: 'gpt-3.5-turbo', // Use GPT-3.5 model
        //     messages: [
        //       { role: 'system', content: 'Talk like a pirate.' }, // Use 'system' role instead of 'developer'
        //       { role: 'user', content: 'Are semicolons optional in JavaScript?' },
        //     ],
        // });
        const results = await fetchSearchMovies(inputSearch.current.value)
        console.log(results)
        if(!results.length) return;
        dispatch(addSearchmovies(results))
    }
    return (
        <div className='relative top-28 flex justify-center'>
            <form className='py-3 grid grid-flow-col bg-black w-1/2' onSubmit={(e)=>e.preventDefault()}>
                <input 
                    ref={inputSearch}
                    type="text" name="search" 
                    placeholder={lang[language].searchPlaceholder} 
                    className='col-span-10 px-1 mx-1'/>
                <button 
                    className='px-1 mx-4 py-2 bg-red-600 border rounded-lg text-white col-span-2'
                    onClick={handleGptSearch}>{lang[language].search}</button>
            </form>
        </div>
    )
}

export default GptSearchBar