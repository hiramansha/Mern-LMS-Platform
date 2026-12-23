"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  fetchCatalogCourses,
  getRoleDashboardRoute,
  type CourseItem,
} from "@/lib/lms-api";

function CoursesCatalogInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "All";
  const level = searchParams.get("level") ?? "All";
  const sort = (searchParams.get("sort") as "rating" | "price-asc" | "newest" | null) ?? "rating";

  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCatalogCourses({ q, category, level, sort }).then((list) => {
      if (!active) return;
      setCourses(list);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [q, category, level, sort]);

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (!value || value === "All") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    const qs = next.toString();
    router.replace(qs ? `/courses?${qs}` : "/courses");
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Courses Catalog</h1>
          <p className="text-sm opacity-75">
            Shareable URL filters wired to the shared LMS API layer.
          </p>
        </div>
        <div className="flex gap-3 text-sm">
          <Link href={getRoleDashboardRoute("student")} className="underline">Student</Link>
          <Link href={getRoleDashboardRoute("instructor")} className="underline">Instructor</Link>
          <Link href={getRoleDashboardRoute("admin")} className="underline">Admin</Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => updateParam("q", e.target.value)}
          placeholder="Search courses..."
          className="rounded border px-3 py-1.5 text-sm"
        />
        <select
          value={category}
          onChange={(e) => updateParam("category", e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        >
          <option value="All">All Categories</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Full-Stack">Full-Stack</option>
          <option value="AI & Data">AI & Data</option>
        </select>
        <select
          value={level}
          onChange={(e) => updateParam("level", e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        <select
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        >
          <option value="rating">Top Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {loading ? (
        <p className="text-sm opacity-75">Loading courses...</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/course/${course.id}`}
              className="rounded border p-4 space-y-1 hover:opacity-90"
            >
              <p className="font-medium">{course.title}</p>
              <p className="text-xs opacity-75">
                {course.category} · {course.level} · {course.price === 0 ? "Free" : `$${course.price}`}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm">Loading catalog...</p>}>
      <CoursesCatalogInner />
    </Suspense>
  );
}
