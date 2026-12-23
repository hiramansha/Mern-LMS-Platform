"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchCatalogCourses,
  fetchSessionUser,
  getRoleDashboardRoute,
  toggleCoursePublish,
  type AuthUser,
  type CourseItem,
} from "@/lib/lms-api";

export default function InstructorDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([fetchSessionUser(), fetchCatalogCourses()]).then(([session, list]) => {
      if (!active) return;
      setUser(session);
      setCourses(list);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const canManage = !user || user.role === "instructor" || user.role === "admin";

  async function handleToggle(course: CourseItem) {
    const nextStatus = course.status === "Published" ? "Draft" : "Published";
    setCourses((prev) =>
      prev.map((c) => (c.id === course.id ? { ...c, status: nextStatus } : c))
    );
    await toggleCoursePublish(course.id, nextStatus);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Instructor Dashboard</h1>
          <p className="text-sm opacity-75">
            Manage course publish state and jump across interlinked LMS views.
          </p>
        </div>
        <div className="flex gap-3 text-sm">
          <Link href="/courses" className="underline">Catalog</Link>
          <Link href="/my-courses" className="underline">Student</Link>
          <Link href={getRoleDashboardRoute("admin")} className="underline">Admin</Link>
        </div>
      </div>

      {!canManage ? (
        <p className="rounded border p-4 text-sm">
          Access restricted to instructors and admins.
        </p>
      ) : loading ? (
        <p className="text-sm opacity-75">Loading courses...</p>
      ) : (
        <div className="grid gap-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex items-center justify-between rounded border p-4"
            >
              <div>
                <p className="font-medium">{course.title}</p>
                <p className="text-xs opacity-75">
                  {course.category} · {course.level} · {course.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle(course)}
                className="rounded border px-3 py-1.5 text-sm"
              >
                {course.status === "Published" ? "Move to Draft" : "Publish"}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
