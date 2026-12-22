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
  demo?: boolean;
}

const CATEGORIES = ["All", "Frontend", "Backend", "Full-Stack", "AI & Data"];
const FALLBACK_API_URL =
  process.env.NEXT_PUBLIC_SERVER_URI ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.skillforge.demo/v1";

const DEMO_COURSES: ICourse[] = [
  {
    _id: "demo-mern-lms",
    title: "Full-Stack MERN & TypeScript Architecture",
    category: "Full-Stack",
    level: "Intermediate",
    price: 49,
    ratings: 4.9,
    duration: "14h 20m",
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    category: "Frontend",
    level: "All Levels",
    price: 0,
    ratings: 4.8,
    duration: "8h 45m",
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-api-rbac",
    title: "Node.js, JWT/RBAC & MongoDB Production APIs",
    category: "Backend",
    level: "Intermediate",
    price: 39,
    ratings: 4.8,
    duration: "11h 10m",
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    },
  },
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<ICourse[]>(DEMO_COURSES);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [usingPreview, setUsingPreview] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${FALLBACK_API_URL.replace(/\/$/, "")}/get-courses`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();
        if (active && Array.isArray(data?.courses) && data.courses.length > 0) {
          setCourses(data.courses);
          setUsingPreview(false);
        }
      } catch {
        if (active) {
          setCourses(DEMO_COURSES);
          setUsingPreview(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const okCat = category === "All" || (c.category || "").toLowerCase() === category.toLowerCase();
      const okQ = !query.trim() || c.title.toLowerCase().includes(query.toLowerCase());
      return okCat && okQ;
    });
  }, [courses, category, query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="inline-flex rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              SkillForge Catalog
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Explore Courses</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Structured tracks, hands-on lessons, checkout, and instant classroom access.
            </p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses by title..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 md:w-80"
          />
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {usingPreview ? "Catalog Preview" : "Live API"} · {filtered.length} courses
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <Link
                key={course._id}
                href={course.demo ? "/courses" : `/course/${course._id}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {course.thumbnail?.url && (
                    <img
                      src={course.thumbnail.url}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                    {course.duration || "Self-paced"}
                  </span>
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
