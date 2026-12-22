"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

interface ICourse {
  _id: string;
  title: string;
  category?: string;
  level?: string;
  price?: number;
  thumbnail?: { url?: string };
  ratings?: number;
  duration?: string;
  instructor?: string;
  demo?: boolean;
}

const CATEGORIES = ["All", "Frontend", "Backend", "Full-Stack", "AI & Data"];

const DEMO_COURSES: ICourse[] = [
  {
    _id: "demo-mern-lms",
    title: "Full-Stack MERN & TypeScript Architecture",
    category: "Full-Stack",
    level: "Intermediate",
    price: 49,
    ratings: 4.9,
    duration: "14h 20m",
    instructor: "SkillForge Studio",
    demo: true,
  },
  {
    _id: "demo-nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    category: "Frontend",
    level: "All Levels",
    price: 0,
    ratings: 4.8,
    duration: "8h 45m",
    instructor: "SkillForge Studio",
    demo: true,
  },
  {
    _id: "demo-api-rbac",
    title: "Node.js, JWT/RBAC & MongoDB Production APIs",
    category: "Backend",
    level: "Intermediate",
    price: 39,
    ratings: 4.8,
    duration: "11h 10m",
    instructor: "SkillForge Studio",
    demo: true,
  },
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<ICourse[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [apiDown, setApiDown] = useState(false);
  const [showDemo, setShowDemo] = useState(true);

  const loadCourses = async () => {
    setLoading(true);
    setApiDown(false);
    const base = process.env.NEXT_PUBLIC_SERVER_URI || process.env.NEXT_PUBLIC_API_URL;
    if (!base) {
      setApiDown(true);
      setCourses(DEMO_COURSES);
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`${base.replace(/\/$/, "")}/get-courses`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const list = Array.isArray(data?.courses) ? data.courses : [];
      setCourses(list.length ? list : DEMO_COURSES);
      setApiDown(list.length === 0);
    } catch {
      setApiDown(true);
      setCourses(DEMO_COURSES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const visibleCourses = useMemo(() => {
    const source = apiDown && !showDemo ? [] : courses;
    return source.filter((c) => {
      const matchesCat = category === "All" || (c.category || "").toLowerCase() === category.toLowerCase();
      const matchesQ = !query.trim() || c.title.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [courses, category, query, apiDown, showDemo]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <section className="border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/80 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <span className="inline-flex items-center rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              SkillForge Catalog
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Explore Courses</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Structured tracks, hands-on lessons, checkout, and instant classroom access.
            </p>
          </div>

          <div className="w-full md:w-80">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses by title..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {apiDown && (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200/90 bg-amber-50/70 px-5 py-4 text-sm dark:border-amber-900/60 dark:bg-amber-950/30 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-amber-950 dark:text-amber-200">
                Backend API isn’t connected yet — showing catalog preview
              </p>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/80">
                Set <code className="rounded bg-amber-100 px-1.5 py-0.5 dark:bg-amber-900/60">NEXT_PUBLIC_SERVER_URI</code> in Vercel for live MongoDB courses.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowDemo((v) => !v)}
                className="rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-200"
              >
                {showDemo ? "Hide Preview" : "Show Preview"}
              </button>
              <button
                type="button"
                onClick={loadCourses}
                className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
              >
                Retry Connection
              </button>
              <Link
                href="/admin"
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Open Admin
              </Link>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          {!loading && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {visibleCourses.length} {visibleCourses.length === 1 ? "course" : "courses"}
            </p>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        ) : visibleCourses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium">No courses match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-3 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <Link
                key={course._id}
                href={course.demo ? "/courses" : `/course/${course._id}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-indigo-500/15 via-slate-100 to-sky-500/15 dark:from-indigo-500/20 dark:via-slate-900 dark:to-sky-500/10">
                  {course.thumbnail?.url ? (
                    <img
                      src={course.thumbnail.url}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between p-5">
                      <span className="w-fit rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
                        {course.demo ? "Sample Track" : course.category || "Course"}
                      </span>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {course.duration || "Self-paced"}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{course.category || "General"}</span>
                    <span>{course.level || "All Levels"}</span>
                  </div>
                  <h2 className="line-clamp-1 text-base font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {course.title}
                  </h2>
                  <div className="flex items-center justify-between pt-2 text-sm font-semibold">
                    <span>{course.price ? `$${course.price}` : "Free"}</span>
                    <span className="text-xs font-normal text-slate-500">
                      ★ {(course.ratings ?? 4.8).toFixed(1)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
