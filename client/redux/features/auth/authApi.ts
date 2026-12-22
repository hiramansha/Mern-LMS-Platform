import {apiSlice} from "../api/apiSlice";
export const authApi=apiSlice.injectEndpoints({endpoints:(b)=>({register:b.mutation({query:(data)=>({url:"/registration",method:"POST",body:data})}),activate:b.mutation({query:(data)=>({url:"/activate-user",method:"POST",body:data})}),login:b.mutation({query:(data)=>({url:"/login",method:"POST",body:data})}),logout:b.query({query:()=>({url:"/logout",method:"GET"})})})});
export const {useRegisterMutation,useActivateMutation,useLoginMutation,useLazyLogoutQuery}=authApi;
