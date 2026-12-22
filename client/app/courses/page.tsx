"use client";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import CourseCard, { type ICourseSummary } from "@/components/course/CourseCard";
import * as coursesApi from "@/redux/features/courses/coursesApi";
type CoursesHook = (arg?: unknown) => { data?: { courses?: ICourseSummary[] }; isLoading?: boolean; isError?: boolean };
export default function CoursesPage() {
  const [query, setQuery] = useState("");
  const apiRecord = coursesApi as Record<string, unknown>;
  const useCoursesHook = (apiRecord.useGetAllCoursesQuery || apiRecord.useGetCoursesQuery) as CoursesHook | undefined;
  const queryState = useCoursesHook ? useCoursesHook(undefined) : { data: { courses: [] }, isLoading: false, isError: false };
  const courses = useMemo(() => (Array.isArray(queryState.data?.courses) ? queryState.data.courses : []), [queryState.data?.courses]);
  const filtered = courses.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (<main className="min-h-screen"><Header /><section className="max-w-6xl mx-auto px-6 py-10 space-y-6"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><h1 className="text-2xl font-bold">Courses</h1><p className="text-sm text-slate-500">Browse courses, checkout, and enter the classroom.</p></div><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses..." className="w-full sm:w-64 rounded-lg border px-3 py-2 text-sm dark:bg-slate-950 dark:border-slate-800" /></div>{queryState.isLoading && <p className="text-sm text-slate-500">Loading courses...</p>}{queryState.isError && <p className="text-sm text-amber-600">API unreachable; showing empty fallback.</p>}<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map((course) => (<CourseCard key={course._id} course={course} />))}</div></section></main>);
}
