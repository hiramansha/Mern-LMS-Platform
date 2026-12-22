interface ICourseItem { _id: string; name: string; description?: string; price?: number; level?: string; ratings?: number; }
"use client";
import CourseCard from "./course/CourseCard";
export default function Courses({courses}:{courses:ICourseItem[]}){return (<section className="max-w-6xl mx-auto px-6 pb-20"><h2 className="text-2xl font-bold mb-6">Featured Courses</h2>{courses.length===0?(<p className="text-sm text-slate-500">No courses published yet.</p>):(<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{courses.map((item)=><CourseCard key={item._id} item={item}/>)}</div>)}</section>);}
