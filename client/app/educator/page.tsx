"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COURSE_DETAILS, ICourseDetail } from "@/lib/catalog";

interface ILectureDraft {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  isPreview: boolean;
}

export default function EducatorStudioPage() {
  const [courses, setCourses] = useState<ICourseDetail[]>(COURSE_DETAILS);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Full-Stack");
  const [level, setLevel] = useState("Intermediate");
  const [price, setPrice] = useState("79");
  const [offerPrice, setOfferPrice] = useState("49");
  const [chapterTitle, setChapterTitle] = useState("Module 1: Foundations");
  const [lectures, setLectures] = useState<ILectureDraft[]>([
    {
      id: "lec-1",
      title: "Welcome & Architecture Overview",
      duration: "08:30",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      isPreview: true,
    },
  ]);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("sf_educator_courses") || "[]");
        if (Array.isArray(saved) && saved.length > 0) {
          setCourses([...saved, ...COURSE_DETAILS]);
        }
      } catch {}
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const addLectureRow = () => {
    setLectures((prev) => [
      ...prev,
      {
        id: `lec-${Date.now()}`,
        title: "",
        duration: "10:00",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        isPreview: false,
      },
    ]);
  };

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newCourse: ICourseDetail = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || "Hands-on engineering track with projects.",
      category,
      level,
      instructor: "Hira Mansha",
      price: Number(price) || 0,
      offerPrice: Number(offerPrice) || 0,
      ratings: 5.0,
      enrolledCount: 1,
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      chapters: [
        {
          id: `ch-${Date.now()}`,
          title: chapterTitle.trim() || "Course Module",
          lectures: lectures
            .filter((l) => l.title.trim())
            .map((l) => ({
              id: l.id,
              title: l.title.trim(),
              duration: l.duration || "10:00",
              videoUrl: l.videoUrl.trim(),
              isPreview: l.isPreview,
            })),
        },
      ],
    };

    const existingCustom = courses.filter((c) => c.id.startsWith("custom-"));
    const updatedCustom = [newCourse, ...existingCustom];
    try {
      localStorage.setItem("sf_educator_courses", JSON.stringify(updatedCustom));
    } catch {}

    setCourses([newCourse, ...COURSE_DETAILS.filter((c) => !updatedCustom.some((u) => u.id === c.id))]);
    setTitle("");
    setSubtitle("");
    setStatusMsg(`Published "${newCourse.title}" to Educator Studio.`);
  };

  const totalEnrollments = courses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-6 py-10">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
              Educator Studio
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Course Builder &amp; Roster
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Create chapters, attach lecture videos &amp; previews, and track enrollments.
            </p>
          </div>
          <div className="flex gap-2.5">
            <Link
              href="/courses"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold dark:border-slate-700"
            >
              Catalog
            </Link>
            <Link
              href="/admin"
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Admin KPIs
            </Link>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs text-slate-500">Total Courses</p>
            <p className="mt-1 text-2xl font-bold">{courses.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs text-slate-500">Total Enrollments</p>
            <p className="mt-1 text-2xl font-bold">{totalEnrollments.toLocaleString()}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs text-slate-500">Avg. Rating</p>
            <p className="mt-1 text-2xl font-bold">4.9 ★</p>
          </div>
        </div>

        {/* Add Course Form */}
        <form
          onSubmit={handlePublish}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-lg font-bold">Add New Course</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course title (e.g., TypeScript Microservices)"
              className="rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm dark:border-slate-700"
            />
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short description"
              className="rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm dark:border-slate-700"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option>Full-Stack</option>
              <option>Frontend</option>
              <option>Backend</option>
              <option>AI &amp; Data</option>
            </select>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option>All Levels</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="List price ($)"
              className="rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm dark:border-slate-700"
            />
            <input
              type="number"
              min="0"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="Offer price ($)"
              className="rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm dark:border-slate-700"
            />
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <input
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Chapter title"
                className="w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700 sm:w-80"
              />
              <button
                type="button"
                onClick={addLectureRow}
                className="rounded-lg border border-indigo-500/40 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300"
              >
                + Add Lecture
              </button>
            </div>

            {lectures.map((lec, idx) => (
              <div key={lec.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <input
                  value={lec.title}
                  onChange={(e) =>
                    setLectures((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item))
                    )
                  }
                  placeholder={`Lecture ${idx + 1} title`}
                  className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700 sm:col-span-5"
                />
                <input
                  value={lec.duration}
                  onChange={(e) =>
                    setLectures((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, duration: e.target.value } : item))
                    )
                  }
                  placeholder="10:00"
                  className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700 sm:col-span-2"
                />
                <input
                  value={lec.videoUrl}
                  onChange={(e) =>
                    setLectures((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, videoUrl: e.target.value } : item))
                    )
                  }
                  placeholder="Video URL"
                  className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-xs dark:border-slate-700 sm:col-span-3"
                />
                <label className="flex items-center gap-1.5 text-xs sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={lec.isPreview}
                    onChange={(e) =>
                      setLectures((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, isPreview: e.target.checked } : item
                        )
                      )
                    }
                  />
                  Preview
                </label>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Publish Course
            </button>
            {statusMsg ? (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {statusMsg}
              </span>
            ) : null}
          </div>
        </form>

        {/* Courses Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h2 className="text-base font-bold">My Courses &amp; Enrollments</h2>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {courses.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-2 px-6 py-4 text-sm sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {c.category} · {c.enrolledCount} enrolled
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">
                    {c.offerPrice === 0 ? "Free" : `$${c.offerPrice}`}
                  </span>
                  <Link
                    href={`/course/${c.id}`}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
                  >
                    Preview
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
