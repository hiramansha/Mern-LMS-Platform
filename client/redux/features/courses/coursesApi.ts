import {apiSlice} from "../api/apiSlice";
export const coursesApi=apiSlice.injectEndpoints({endpoints:(b)=>({getAllCourses:b.query({query:()=>({url:"/get-courses",method:"GET"})}),getSingleCourse:b.query({query:(id:string)=>({url:`/get-course/${id}`,method:"GET"})}),getCourseContent:b.query({query:(id:string)=>({url:`/get-course-content/${id}`,method:"GET"})})})});
export const {useGetAllCoursesQuery,useGetSingleCourseQuery,useGetCourseContentQuery}=coursesApi;
