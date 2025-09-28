import { useSelector,useDispatch } from "react-redux"
import { removeUser } from "../config/store/slices/authSlice";
import { toggleBrowseAction } from "../config/store/slices/gptslice";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import {setLanguage} from "../config/store/slices/configSlice"
import lang from "../config/languageConstants";
import { selectToggleBrowse,selectLanguage } from './../config/store/selectors';
import { english,telugu,HEADER_IMG,HEADER_ICON,signOutButton,browse,gptSearch } from "../config/constants";

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth);
  const language = useSelector(selectLanguage)
  const toggleBrowse = useSelector(selectToggleBrowse)
  const handleSignout = ()=>{
    signOut(auth).then(() => {
      dispatch(removeUser())
      navigate('/')
    }).catch((error) => {
      // An error happened.
    });

  }

  const handletoggle = ()=>{
    dispatch(toggleBrowseAction())
  }

  const handleLanguageChange=(e)=>{
    dispatch(setLanguage(e.target.value))
  }
  return (
    <div className="absolute w-full p-2 bg-gradient-to-b from-black z-50 flex justify-between">
      <img 
          src={HEADER_IMG} 
          alt="netflix" 
          width='150px'
      />
      {user && 
        <div className="flex">
          <button className="text-white mx-2 py-1 px-2 border rounded-md h-10 bg-purple-700" onClick={handletoggle}>{toggleBrowse?lang[language].browse:lang[language].gptSearch}</button>
          <img 
            alt="user-icon"
            src={HEADER_ICON}
            className="py-2 w-6 h-10"
          />
          <button className="mx-2 border rounded-md px-2 py-1 text-white h-10" onClick={handleSignout}>{lang[language].signOut}</button>
          <select className="mx-2 rounded-md h-10" onChange={handleLanguageChange}>
            <option value="en">{english}</option>
            <option value="telugu">{telugu}</option>
          </select>
        </div>
      }
      

    </div>
  )
}

export default Header