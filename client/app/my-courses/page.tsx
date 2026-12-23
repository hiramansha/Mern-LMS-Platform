"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COURSE_DETAILS } from "@/lib/catalog";

function readEnrolledIds(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem("sf_enrolled") || "[]");
    return Array.isArray(saved) ? saved.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function MyCoursesPage() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIds(readEnrolledIds());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const list = COURSE_DETAILS.filter((c) => ids.includes(c.id));

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Enrollments</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Continue watching your enrolled engineering courses.
            </p>
          </div>
          <Link href="/courses" className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
            Browse Catalog
          </Link>
        </div>

        {list.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-400">Abhi koi course enroll nahi hai.</p>
            <Link href="/course/demo-mern-lms" className="mt-4 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
              Open Sample Course
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {list.map((c) => (
              <Link
                key={c.id}
                href={`/course/${c.id}`}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <img src={c.thumbnail} alt={c.title} className="aspect-video w-full object-cover" />
                <div className="p-5">
                  <h2 className="font-bold">{c.title}</h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{c.instructor}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
