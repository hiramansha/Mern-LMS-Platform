"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import Header from "@/components/Header";
import { useGetCourseContentQuery } from "@/redux/features/courses/coursesApi";

interface ILesson {
  title?: string;
  description?: string;
}

export default function CourseAccessPage() {
  const params = useParams<{ id: string }>();
  const { data, isLoading, isError } = useGetCourseContentQuery(params.id);
  const [idx, setIdx] = useState(0);
  const lessons: ILesson[] = Array.isArray(data?.content) ? data.content : [];
  const active = lessons[idx];

  return (
    <main className="min-h-screen">
      <Header />
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border p-5 dark:border-slate-800">
          {isLoading ? (
            <p className="text-sm text-slate-500">Loading classroom...</p>
          ) : isError ? (
            <p className="text-sm text-red-500">Purchase this course to unlock lessons.</p>
          ) : (
            <div>
              <h1 className="text-xl font-bold">{active?.title || "Lesson"}</h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {active?.description || "Select a lesson from the syllabus."}
              </p>
            </div>
          )}
        </div>
        <aside className="rounded-2xl border p-4 dark:border-slate-800 space-y-2">
          <h2 className="font-semibold mb-2">Syllabus</h2>
          {lessons.map((l, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={
                i === idx
                  ? "w-full text-left px-3 py-2 rounded-lg text-sm bg-indigo-600 text-white"
                  : "w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              }
            >
              {l.title || "Lesson " + (i + 1)}
            </button>
          ))}
        </aside>
      </section>
    </main>
  );
}
