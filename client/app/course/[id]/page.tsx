"use client";
import {useParams} from "next/navigation";
import Header from "@/components/Header";
import CheckoutForm from "@/components/course/CheckoutForm";
import {useGetSingleCourseQuery} from "@/redux/features/courses/coursesApi";
export default function CourseDetailPage(){const params=useParams<{id:string}>();const {data,isLoading}=useGetSingleCourseQuery(params.id);const course=data?.course;return (<main className="min-h-screen"><Header/><section className="max-w-4xl mx-auto px-6 py-12">{isLoading?<p className="text-sm text-slate-500">Loading course...</p>:!course?<p className="text-sm text-slate-500">Course not found.</p>:<div><h1 className="text-3xl font-bold">{course.name}</h1><p className="mt-3 text-slate-600 dark:text-slate-400">{course.description}</p><p className="mt-4 text-2xl font-bold text-indigo-600 dark:text-indigo-400">{course.price===0?"Free":`$${course.price}`}</p><CheckoutForm courseId={course._id} amount={course.price||0}/></div>}</section></main>);}
