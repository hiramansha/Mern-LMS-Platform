import {createSlice,PayloadAction} from "@reduxjs/toolkit";
interface AuthState{token:string;user:Record<string,unknown>|null;}
const initialState:AuthState={token:"",user:null};
const authSlice=createSlice({name:"auth",initialState,reducers:{userRegistration:(state,action:PayloadAction<{token:string}>)=>{state.token=action.payload.token;},userLoggedIn:(state,action:PayloadAction<{token:string;user:Record<string,unknown>}>)=>{state.token=action.payload.token;state.user=action.payload.user;},userLoggedOut:(state)=>{state.token="";state.user=null;}}});
export const {userRegistration,userLoggedIn,userLoggedOut}=authSlice.actions;
export default authSlice.reducer;
