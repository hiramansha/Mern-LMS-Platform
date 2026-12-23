"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getCourseById } from "@/lib/catalog";

function CourseDetailContent() {
  const params = useParams<{ id: string }>();
  const course = useMemo(() => getCourseById(params?.id || ""), [params?.id]);
  const [enrolled, setEnrolled] = useState(false);
  const [openChapter, setOpenChapter] = useState<string>(course.chapters[0]?.id || "");
  const [activeVideo, setActiveVideo] = useState<string>(
    course.chapters[0]?.lectures[0]?.videoUrl || ""
  );
  const [rating, setRating] = useState<number>(5);
  const [ratedMsg, setRatedMsg] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("sf_enrolled") || "[]");
      if (Array.isArray(saved) && saved.includes(course.id)) {
        queueMicrotask(() => setEnrolled(true));
      }
    } catch {}
  }, [course.id]);

  const handleEnroll = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("sf_enrolled") || "[]");
      const next = Array.from(new Set([...(Array.isArray(saved) ? saved : []), course.id]));
      localStorage.setItem("sf_enrolled", JSON.stringify(next));
    } catch {}
    setEnrolled(true);
  };

  const discountPct =
    course.price > 0
      ? Math.round(((course.price - course.offerPrice) / course.price) * 100)
      : 100;

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-6 py-10 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        <div className="space-y-2">
          <span className="inline-flex rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
            {course.category} · {course.level}
          </span>
          <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{course.subtitle}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ★ {course.ratings} ({course.enrolledCount} enrolled) · Instructor: {course.instructor}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black dark:border-slate-800">
          <video src={activeVideo} controls className="aspect-video w-full" />
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold">Course Curriculum</h2>
          {course.chapters.map((ch) => {
            const isOpen = openChapter === ch.id;
            return (
              <div
                key={ch.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => setOpenChapter(isOpen ? "" : ch.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold"
                >
                  <span>{ch.title}</span>
                  <span className="text-xs text-slate-500">{ch.lectures.length} lectures</span>
                </button>
                {isOpen ? (
                  <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                    {ch.lectures.map((lec) => (
                      <button
                        key={lec.id}
                        type="button"
                        onClick={() => setActiveVideo(lec.videoUrl)}
                        className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800/60"
                      >
                        <span className="font-medium">
                          {lec.isPreview ? "▶ Preview: " : "🔒 "}
                          {lec.title}
                        </span>
                        <span className="text-slate-500">{lec.duration}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-bold">Rate this course</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setRating(n);
                  setRatedMsg(`Saved ${n}/5 rating`);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  rating >= n ? "bg-amber-400 text-slate-950" : "bg-slate-200 dark:bg-slate-800"
                }`}
              >
                ★ {n}
              </button>
            ))}
            {ratedMsg ? <span className="text-xs text-emerald-600">{ratedMsg}</span> : null}
          </div>
        </section>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-20 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <img src={course.thumbnail} alt={course.title} className="aspect-video w-full object-cover" />
          <div className="space-y-4 p-5">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">
                {course.offerPrice === 0 ? "Free" : `$${course.offerPrice}`}
              </span>
              <span className="text-sm text-slate-400 line-through">${course.price}</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                {discountPct}% off
              </span>
            </div>

            {enrolled ? (
              <Link
                href="/my-courses"
                className="block w-full rounded-xl bg-emerald-600 py-3 text-center text-xs font-semibold text-white hover:bg-emerald-500"
              >
                Go to My Enrollments
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleEnroll}
                className="w-full rounded-xl bg-indigo-600 py-3 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                {course.offerPrice === 0 ? "Enroll for Free" : "Enroll Now"}
              </button>
            )}
          </div>
        </div>
      </aside>
    </main>
  );
}

export default function CourseDetailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
            <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-900" />
          </main>
        }
      >
        <CourseDetailContent />
      </Suspense>
      <Footer />
    </div>
  );
}
