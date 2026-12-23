"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchCatalogCourses,
  fetchSessionUser,
  getRoleDashboardRoute,
  type AuthUser,
  type CourseItem,
} from "@/lib/lms-api";

export default function MyCoursesPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([fetchSessionUser(), fetchCatalogCourses()]).then(([session, list]) => {
      if (!active) return;
      setUser(session);
      setCourses(list.filter((c) => c.status === "Published"));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Student Dashboard</h1>
          <p className="text-sm opacity-75">
            {user ? `Signed in as ${user.name} (${user.role})` : "Track progress and resume your enrolled courses."}
          </p>
        </div>
        <div className="flex gap-3 text-sm">
          <Link href="/courses" className="underline">Catalog</Link>
          <Link href="/instructor" className="underline">Instructor</Link>
          <Link href={getRoleDashboardRoute("admin")} className="underline">Admin</Link>
        </div>
      </div>

      {loading ? (
        <p className="text-sm opacity-75">Loading enrolled courses...</p>
      ) : (
        <div className="grid gap-4">
          {courses.map((course) => {
            const pct = course.progressPercent ?? 0;
            return (
              <div
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded border p-4"
              >
                <div className="space-y-1">
                  <p className="font-medium">{course.title}</p>
                  <p className="text-xs opacity-75">
                    {course.category} · {course.level} · Progress: {pct}%
                  </p>
                  <div className="h-2 w-56 overflow-hidden rounded bg-black/10">
                    <div className="h-full bg-current" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <Link
                  href={`/course/${course.id}`}
                  className="rounded border px-3 py-1.5 text-sm"
                >
                  {pct > 0 ? "Resume" : "Start Course"}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
