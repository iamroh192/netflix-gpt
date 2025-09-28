import lang from "../config/languageConstants"
import { useSelector } from "react-redux"
import { selectLanguage } from "../config/store/selectors"

function VideoTitle({title,description}) {
  const language = useSelector(selectLanguage)
  return (
    <div className='mx-1 absolute text-white bg-gradient-to-r px-10 from-black h-screen aspect-video'>
        <h1 className='font-bold text-4xl pt-[20%]'>{title}</h1>
        <p className='my-2 w-1/3'>{description}</p>
        <div className='mt-2'>
            <button className='mr-2 px-8 py-2 border border-black rounded-lg bg-gray-500'>{lang[language].play}</button>
            <button className='px-8 py-2 border border-black rounded-lg bg-gray-500'>{lang[language].moreInfo}</button>
        </div>

    </div>
  )
}

export default VideoTitle