import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-sm font-bold text-white shadow-sm">
              S
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              SkillForge LMS
            </span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Practical engineering cohorts, structured curricula, Stripe checkout, Q&amp;A threads, and live admin analytics.
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <p className="font-semibold text-slate-900 dark:text-white">Platform</p>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li><Link href="/" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link></li>
            <li><Link href="/courses" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Courses Catalog</Link></li>
            <li><Link href="/admin" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">Admin Dashboard</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <p className="font-semibold text-slate-900 dark:text-white">Architecture</p>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li>Next.js App Router &amp; Tailwind</li>
            <li>Node.js, Express &amp; MongoDB</li>
            <li>Redis Cache &amp; JWT/RBAC</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/70 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
          <span>© 2026 SkillForge LMS. All rights reserved.</span>
          <span>Built with TypeScript &amp; MERN</span>
        </div>
      </div>
    </footer>
  );
}
