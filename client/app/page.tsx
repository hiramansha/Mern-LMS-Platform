import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HIGHLIGHTS = [
  { label: "Structured Tracks", value: "10+", accent: "from-indigo-500 to-violet-500" },
  { label: "Hands-On Labs", value: "360+", accent: "from-cyan-500 to-sky-500" },
  { label: "Avg. Rating", value: "4.8 ★", accent: "from-amber-500 to-orange-500" },
];

const FEATURED = [
  {
    title: "Full-Stack MERN & TypeScript",
    tag: "Full-Stack",
    desc: "Auth, RBAC, REST APIs, Redis caching, and production deploys.",
    href: "/courses",
  },
  {
    title: "Next.js App Router & UI Systems",
    tag: "Frontend",
    desc: "Server/client boundaries, accessible components, and theme tokens.",
    href: "/courses",
  },
  {
    title: "Applied LLM & RAG Pipelines",
    tag: "AI & Data",
    desc: "Embeddings, hybrid retrieval, evaluation harnesses, and guardrails.",
    href: "/courses",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-indigo-50 via-white to-cyan-50/70 dark:border-slate-800 dark:from-slate-950 dark:via-indigo-950/30 dark:to-slate-900">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/20" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/15" />

          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-500/30 dark:bg-slate-900/80 dark:text-indigo-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Cohort LMS Platform
              </span>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Learn Practical Engineering{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-300">
                  With Real Projects
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Structured courses, Stripe checkout, course Q&amp;A, and live admin notifications—designed for fast, focused mastery.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-500"
                >
                  Explore Courses
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white/90 px-6 py-3 text-sm font-semibold text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500/50"
                >
                  Open Admin
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur transition duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/85"
                >
                  <div className={`mb-2 h-1.5 w-12 rounded-full bg-gradient-to-r ${item.accent}`} />
                  <p className="text-2xl font-bold tracking-tight">{item.value}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Tracks */}
        <section className="mx-auto max-w-6xl space-y-8 px-6 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Curated Paths
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Featured Tracks
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400"
            >
              View all 10 courses →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED.map((track) => (
              <Link
                key={track.title}
                href={track.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40"
              >
                <div className="space-y-3">
                  <span className="inline-flex rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                    {track.tag}
                  </span>
                  <h3 className="text-lg font-bold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {track.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {track.desc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-xs font-semibold text-slate-900 transition group-hover:translate-x-1 dark:text-slate-100">
                  Start learning →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
