import Link from "next/link";
import { Suspense } from "react";

const courseCatalog: Record<
  string,
  { title: string; level: string; price: string; summary: string }
> = {
  "mern-ts": {
    title: "Full-Stack MERN & TypeScript Architecture",
    level: "Intermediate",
    price: "$49",
    summary:
      "Build production APIs, auth flows, and responsive Next.js frontends with strict TypeScript.",
  },
  "llm-rag": {
    title: "Applied LLM Engineering & RAG Pipelines",
    level: "Advanced",
    price: "$59",
    summary:
      "Design retrieval pipelines, evaluation harnesses, and reliable tool-calling workflows.",
  },
};

export function generateStaticParams() {
  return Object.keys(courseCatalog).map((slug) => ({ slug }));
}

async function CourseDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courseCatalog[slug] ?? {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    level: "All Levels",
    price: "$39",
    summary:
      "Structured SkillForge LMS course module with hands-on labs and checkpoints.",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            SkillForge LMS · {slug}
          </p>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <p className="mt-1 text-sm text-slate-400">
            {course.level} · {course.price}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            href="/courses"
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 hover:border-indigo-400"
          >
            All Courses
          </Link>
          <Link
            href="/dashboard/student"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
          >
            Student Dashboard
          </Link>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
        <h2 className="text-lg font-semibold">Course Overview</h2>
        <p className="text-sm leading-relaxed text-slate-300">
          {course.summary}
        </p>
        <div className="flex flex-wrap gap-3 pt-2 text-sm">
          <Link
            href="/dashboard/instructor"
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 hover:border-indigo-400"
          >
            Instructor View
          </Link>
          <Link
            href="/admin"
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 hover:border-indigo-400"
          >
            Admin Panel
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
            Loading course...
          </div>
        }
      >
        <CourseDetails params={params} />
      </Suspense>
    </main>
  );
}
