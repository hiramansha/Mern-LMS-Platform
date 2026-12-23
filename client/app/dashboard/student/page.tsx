import Link from "next/link";

export default function StudentDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              SkillForge LMS
            </p>
            <h1 className="text-3xl font-bold">Student Dashboard</h1>
            <p className="text-sm text-slate-400">
              Enrolled courses, progress, and learning activity.
            </p>
          </div>
          <div className="flex gap-2 text-sm">
            <Link
              href="/courses"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Browse Courses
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
            <p className="text-xs text-slate-400">Enrolled Courses</p>
            <p className="mt-2 text-2xl font-bold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-xs text-slate-400">Completed Lessons</p>
            <p className="mt-2 text-2xl font-bold">0</p>
          </div>
          <div className="rounded-2xl border-slate-800 bg-slate-900 border p-5">
            <p className="text-xs text-slate-400">Certificates</p>
            <p className="mt-2 text-2xl font-bold">0</p>
          </div>
        </div>
      </div>
    </main>
  );
}
