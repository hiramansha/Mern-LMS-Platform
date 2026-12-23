import Link from "next/link";

export default function InstructorDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              SkillForge LMS
            </p>
            <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
            <p className="text-sm text-slate-400">
              Manage courses, curriculum modules, and student engagement.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              href="/courses"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Browse Courses
            </Link>
            <Link
              href="/dashboard/student"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Student View
            </Link>
            <Link
              href="/"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
            >
              Home
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs text-slate-400">Published Courses</p>
            <p className="mt-2 text-2xl font-bold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs text-slate-400">Active Learners</p>
            <p className="mt-2 text-2xl font-bold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs text-slate-400">Average Rating</p>
            <p className="mt-2 text-2xl font-bold">—</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Quick Actions</h2>
            <p className="text-sm text-slate-400">
              Jump into course creation or review existing catalog routes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/admin/create-course"
              className="rounded-xl bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500"
            >
              Create Course
            </Link>
            <Link
              href="/instructor"
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 font-medium hover:border-indigo-400"
            >
              Legacy Instructor Route
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
