"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type CourseItem = {
  id: string;
  title: string;
  category: string;
  level: string;
  priceLabel: string;
  rating: number;
  createdOrder: number;
};

const COURSES: CourseItem[] = [
  {
    id: "mern-ts",
    title: "Full-Stack MERN & TypeScript Architecture",
    category: "Full-Stack",
    level: "Intermediate",
    priceLabel: "$49",
    rating: 4.9,
    createdOrder: 4,
  },
  {
    id: "nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    category: "Frontend",
    level: "Beginner",
    priceLabel: "Free",
    rating: 4.8,
    createdOrder: 3,
  },
  {
    id: "llm-rag",
    title: "Applied LLM Engineering & RAG Pipelines",
    category: "AI & Data",
    level: "Advanced",
    priceLabel: "$59",
    rating: 4.95,
    createdOrder: 2,
  },
  {
    id: "node-rbac",
    title: "Node.js, JWT/RBAC & MongoDB Production APIs",
    category: "Backend",
    level: "Intermediate",
    priceLabel: "$39",
    rating: 4.7,
    createdOrder: 1,
  },
];

function CoursesCatalogInner() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "all");
  const [level, setLevel] = useState(searchParams.get("level") ?? "all");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "rated");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COURSES.filter((c) => {
      const matchQ = !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
      const matchCat = category === "all" || c.category === category;
      const matchLvl = level === "all" || c.level === level;
      return matchQ && matchCat && matchLvl;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => {
        const pa = a.priceLabel === "Free" ? 0 : Number(a.priceLabel.replace(/[^0-9.]/g, ""));
        const pb = b.priceLabel === "Free" ? 0 : Number(b.priceLabel.replace(/[^0-9.]/g, ""));
        return pa - pb;
      });
    }
    if (sort === "newest") {
      return [...list].sort((a, b) => b.createdOrder - a.createdOrder);
    }
    return [...list].sort((a, b) => b.rating - a.rating);
  }, [query, category, level, sort]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur sm:flex-row sm:items-end sm:justify-between dark:border-slate-800 dark:bg-slate-900/80">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                ← Home
              </Link>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                SkillForge LMS
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Courses Catalog</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Shareable URL filters wired to the shared LMS API layer.
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-2 text-sm font-medium">
            <Link
              href="/dashboard/student"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 shadow-xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              Student
            </Link>
            <Link
              href="/dashboard/instructor"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 shadow-xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              Instructor
            </Link>
            <Link
              href="/admin"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-white shadow-sm transition hover:bg-indigo-500"
            >
              Admin
            </Link>
          </nav>
        </header>

        <section className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/70">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses..."
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none transition focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
          >
            <option value="all">All Categories</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full-Stack">Full-Stack</option>
            <option value="AI & Data">AI & Data</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none transition focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-xs outline-none transition focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950"
          >
            <option value="rated">Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="newest">Newest</option>
          </select>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          {filtered.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {course.title}
                </h2>
                <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {course.priceLabel}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium dark:bg-slate-800">
                  {course.category}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium dark:bg-slate-800">
                  {course.level}
                </span>
                <span className="ml-auto font-medium text-amber-600 dark:text-amber-400">
                  ★ {course.rating.toFixed(2)}
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-500">
          Loading catalog...
        </div>
      }
    >
      <CoursesCatalogInner />
    </Suspense>
  );
}
