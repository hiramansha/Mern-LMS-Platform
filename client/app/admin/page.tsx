import Link from "next/link";

const orders = [
  {
    course: "Full-Stack MERN & TypeScript Architecture",
    email: "student@skillforge.dev",
    amount: "$49",
    status: "Paid",
  },
  {
    course: "Applied LLM Engineering & RAG Pipelines",
    email: "learner@skillforge.dev",
    amount: "$59",
    status: "Pending",
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              SkillForge LMS
            </p>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-slate-400">
              4 courses · $49 paid revenue · 1 unread alerts
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              href="/courses"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Catalog
            </Link>
            <Link
              href="/dashboard/student"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Student
            </Link>
            <Link
              href="/dashboard/instructor"
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
            >
              Instructor
            </Link>
            <Link
              href="/admin/create-course"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
            >
              Create Course
            </Link>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Orders</h2>
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.email}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4"
              >
                <div>
                  <p className="font-medium text-slate-100">{order.course}</p>
                  <p className="text-sm text-slate-400">{order.email}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-100">{order.amount}</p>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      order.status === "Paid"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Notifications (1 unread)</h2>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm text-slate-200">
                4 urgent Q&amp;A threads waiting for instructor reply
              </p>
              <button
                type="button"
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-400"
              >
                Mark read
              </button>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
              New enrollment on Next.js App Router &amp; Accessible UI Systems
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
