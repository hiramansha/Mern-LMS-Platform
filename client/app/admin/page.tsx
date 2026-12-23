"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";

interface SessionUser {
  name: string;
  email: string;
  role: "admin" | "student";
}

const KPI_CARDS = [
  { label: "Total Courses", value: "10", delta: "+2 this week", tone: "from-indigo-500 to-violet-500" },
  { label: "Active Learners", value: "1,480", delta: "+14.2%", tone: "from-cyan-500 to-sky-500" },
  { label: "Monthly Revenue", value: "$18,940", delta: "+9.8%", tone: "from-emerald-500 to-teal-500" },
  { label: "Open Q&A Threads", value: "12", delta: "4 urgent", tone: "from-amber-500 to-orange-500" },
];

const MANAGED_COURSES = [
  { id: "1", title: "Full-Stack MERN & TypeScript Architecture", category: "Full-Stack", price: "$49", status: "Published" },
  { id: "2", title: "Applied LLM Engineering & RAG Pipelines", category: "AI & Data", price: "$59", status: "Published" },
  { id: "3", title: "Node.js, JWT/RBAC & MongoDB Production APIs", category: "Backend", price: "$39", status: "Draft" },
  { id: "4", title: "Next.js App Router & Accessible UI Systems", category: "Frontend", price: "Free", status: "Published" },
];

export default function AdminDashboardPage() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("sf_user");
      if (raw) { const parsed = JSON.parse(raw); queueMicrotask(() => setUser(parsed)); }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("sf_user");
    setUser(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-6 py-10">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
              Instructor &amp; Ops Console
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {user
                ? `Signed in as ${user.name} (${user.role})`
                : "Sign in to manage courses, orders, notifications, and analytics."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/courses"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              View Courses
            </Link>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
              >
                Logout
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                Sign In
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_CARDS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`mb-3 h-1.5 w-12 rounded-full bg-gradient-to-r ${kpi.tone}`} />
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <p className="mt-1 text-2xl font-bold">{kpi.value}</p>
              <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {kpi.delta}
              </p>
            </div>
          ))}
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h2 className="text-base font-bold">Course Management</h2>
            <Link
              href="/courses"
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Open catalog →
            </Link>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {MANAGED_COURSES.map((row) => (
              <div
                key={row.id}
                className="flex flex-col justify-between gap-2 px-6 py-4 text-sm sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold">{row.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{row.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{row.price}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      row.status === "Published"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={(loggedIn) => setUser(loggedIn)}
      />
    </div>
  );
}
