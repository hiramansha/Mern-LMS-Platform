"use client";


import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";
import Header from "@/components/Header";
import { useGetCourseContentQuery } from "@/redux/features/courses/coursesApi";

interface ILesson {
  _id?: string;
  title?: string;
  description?: string;
}

function CourseAccessContent() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id ?? "";
  const { data, isLoading, isError, refetch } = useGetCourseContentQuery(courseId, {
    skip: !courseId,
  });

  const [idx, setIdx] = useState(0);
  const [question, setQuestion] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");
  const [msg, setMsg] = useState("");

  const lessons: ILesson[] = Array.isArray(data?.content) ? data.content : [];
  const active = lessons[idx];
  const base = process.env.NEXT_PUBLIC_SERVER_URI || "http://localhost:8000/api/v1";

  const submitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!active?._id) return;
    const res = await fetch(`${base}/add-question`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ courseId, contentId: active._id, question }),
    });
    const json = await res.json().catch(() => ({}));
    setMsg(res.ok ? "Question posted!" : json.message || "Failed");
    if (res.ok) {
      setQuestion("");
      refetch();
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${base}/add-review/${courseId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ rating: Number(rating), review }),
    });
    const json = await res.json().catch(() => ({}));
    setMsg(res.ok ? "Review submitted!" : json.message || "Failed");
    if (res.ok) setReview("");
  };

  return (
    <main className="min-h-screen">
      <Header />
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border p-5 dark:border-slate-800">
            {isLoading ? (
              <p className="text-sm text-slate-500">Loading classroom...</p>
            ) : isError ? (
              <p className="text-sm text-red-500">Purchase this course to unlock lessons.</p>
            ) : (
              <div>
                <h1 className="text-xl font-bold">{active?.title || "Lesson"}</h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {active?.description || "Select a lesson from the syllabus."}
                </p>
              </div>
            )}
          </div>

          <form onSubmit={submitQuestion} className="rounded-2xl border p-5 dark:border-slate-800 space-y-3">
            <h2 className="font-semibold">Ask a Question</h2>
            <textarea
              required
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question about this lesson..."
              className="w-full rounded-lg border px-3 py-2 text-sm dark:bg-slate-950"
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">
              Post Question
            </button>
          </form>

          <form onSubmit={submitReview} className="rounded-2xl border p-5 dark:border-slate-800 space-y-3">
            <h2 className="font-semibold">Leave a Review</h2>
            <div className="flex gap-3">
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="rounded-lg border px-3 py-2 text-sm dark:bg-slate-950"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
              <input
                required
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Share your feedback..."
                className="flex-1 rounded-lg border px-3 py-2 text-sm dark:bg-slate-950"
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">
              Submit Review
            </button>
          </form>

          {msg && <p className="text-sm text-slate-500">{msg}</p>}
        </div>

        <aside className="rounded-2xl border p-4 dark:border-slate-800 space-y-2">
          <h2 className="font-semibold mb-2">Syllabus</h2>
          {lessons.map((l, i) => (
            <button
              key={l._id || i}
              type="button"
              onClick={() => setIdx(i)}
              className={
                i === idx
                  ? "w-full text-left px-3 py-2 rounded-lg text-sm bg-indigo-600 text-white"
                  : "w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              }
            >
              {l.title || `Lesson ${i + 1}`}
            </button>
          ))}
        </aside>
      </section>
    </main>
  );
}

function CourseAccessInner() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading...</div>}>
      <CourseAccessContent />
    </Suspense>
  );
}
export default function CourseAccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading...</div>}>
      <CourseAccessInner />
    </Suspense>
  );
}
