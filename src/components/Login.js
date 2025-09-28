import Header from './Header';
import { useRef, useState } from 'react';
import {ValidateForm} from '../config/Validate';
import {auth} from '../config/firebase'
import { createUserWithEmailAndPassword,signInWithEmailAndPassword  } from "firebase/auth";
import { useDispatch } from 'react-redux';
import {addUser} from '../config/store/slices/authSlice'
import {useNavigate} from 'react-router-dom'
import { signIn,signUp,LOGIN_IMG} from '../config/constants';
const Login = ()=>{
    const [isLogInPage,setIsLogInPage] = useState(true)
    const [errorMessage,setErrormessage] = useState(null)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const email = useRef(null);
    const password = useRef(null);
    const name = useRef(null)
    const handleIsLogInPage = () =>{
        setIsLogInPage(!isLogInPage)
    }

    const handleButtonClick = ()=>{
        const validateMessage = ValidateForm(email.current.value,password.current.value,!isLogInPage ? name.current?.value : undefined)
        setErrormessage(validateMessage)
        if(validateMessage) return;

        if(!isLogInPage){
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    if(user) {
                        setIsLogInPage(true)
                        email.current.value = null;
                        password.current.value = null;
                    }
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrormessage(errorCode + "-" +errorMessage)
                });
        } else{
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    const {uid,email,displayName:displayName} = user
                    if(user){
                        dispatch(addUser({uid,email,displayName}))
                        navigate('/browse')
                    }
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrormessage(errorCode + "-" +errorMessage)
                });
        }

    }
    return(
        <div>
            <Header/>
            <div className='absolute'>
                <img 
                    src={LOGIN_IMG} 
                    className="h-full"
                />
            </div>
            <form 
                className="align-center absolute w-3/12 bg-black mx-auto my-auto top-32 right-0 left-0 px-10 bg-opacity-80 py-10"
                onSubmit={(e)=>e.preventDefault()}
                >
                <h1 className="text-white text-3xl px-14 py-4">{isLogInPage?'Sign In':'SignUp'}</h1>
                <input type="text" placeholder="Email" className="p-2 my-2 w-full bg-gray-700" ref={email}/>
                {!isLogInPage && 
                    <input ref={name} type="text" placeholder="Name" className="p-2 my-2 w-full bg-gray-700" />
                }
                <input type='password' placeholder='password' className='p-2 my-2 w-full bg-gray-700' ref={password}/>
                {errorMessage && <p className='text-red-500 text-lg'>{errorMessage}</p>}
                <button className='py-1 px-2 my-2 text-white text-3ml border border-white rounded-md bg-red-700 w-full' onClick={handleButtonClick}>
                    {isLogInPage?signIn:signUp}
                </button>
                <p className='my-2 text-white cursor-pointer'
                    onClick={handleIsLogInPage}>
                    {isLogInPage?'New to Netflix? Signup now':'Already User?Signin'}
                </p>
            </form>

        </div>
    )
}

export default Login