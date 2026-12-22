"use client";
import Header from "@/components/Header";
import Courses from "@/components/Courses";
import {useGetAllCoursesQuery} from "@/redux/features/courses/coursesApi";
export default function CoursesPage(){const {data,isLoading}=useGetAllCoursesQuery(undefined);return (<main className="min-h-screen"><Header/><div className="pt-10">{isLoading?<p className="max-w-6xl mx-auto px-6 text-sm text-slate-500">Loading courses...</p>:<Courses courses={data?.courses||[]}/>}</div></main>);}
