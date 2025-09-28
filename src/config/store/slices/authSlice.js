import { createSlice } from '@reduxjs/toolkit';

const AuthSlice = createSlice({
    name: 'user',
    initialState: null,
    reducers: {
        addUser:(state,action)=>{
            return { ...action.payload }
        },
        removeUser:(state,action)=>{
            return null
        }
    }
})

export const {addUser,removeUser} = AuthSlice.actions;
export default AuthSlice.reducer;