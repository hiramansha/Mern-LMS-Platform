"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface ICourse {
  _id: string;
  title: string;
  subtitle?: string;
  category?: string;
  level?: string;
  price?: number;
  thumbnail?: { url?: string };
  ratings?: number;
  duration?: string;
  lessons?: number;
  demo?: boolean;
}

const CATEGORIES = ["All", "Frontend", "Backend", "Full-Stack", "AI & Data"];
const API_BASE =
  process.env.NEXT_PUBLIC_SERVER_URI || process.env.NEXT_PUBLIC_API_URL || "";

const CATALOG_COURSES: ICourse[] = [
  {
    _id: "demo-mern-lms",
    title: "Full-Stack MERN & TypeScript Architecture",
    subtitle: "Auth, RBAC, REST APIs, Redis caching, and production deployment.",
    category: "Full-Stack",
    level: "Intermediate",
    price: 49,
    ratings: 4.9,
    duration: "14h 20m",
    lessons: 48,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    subtitle: "Server/client boundaries, design tokens, keyboard UX, and SEO.",
    category: "Frontend",
    level: "All Levels",
    price: 0,
    ratings: 4.8,
    duration: "8h 45m",
    lessons: 29,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-api-rbac",
    title: "Node.js, JWT/RBAC & MongoDB Production APIs",
    subtitle: "Schema modeling, aggregation pipelines, rate limiting, and audit logs.",
    category: "Backend",
    level: "Intermediate",
    price: 39,
    ratings: 4.8,
    duration: "11h 10m",
    lessons: 36,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-ai-agents",
    title: "Applied LLM Engineering & RAG Pipelines",
    subtitle: "Embeddings, hybrid retrieval, evaluation harnesses, and guardrails.",
    category: "AI & Data",
    level: "Intermediate",
    price: 59,
    ratings: 4.9,
    duration: "12h 30m",
    lessons: 41,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-react-perf",
    title: "React Performance, State & Testing Mastery",
    subtitle: "Profiling renders, optimistic UI, Playwright flows, and bundle budgets.",
    category: "Frontend",
    level: "Advanced",
    price: 35,
    ratings: 4.7,
    duration: "9h 15m",
    lessons: 31,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-data-systems",
    title: "Data Pipelines, SQL & Analytics Warehousing",
    subtitle: "Incremental ETL, partitioning, cohort queries, and dashboarding.",
    category: "AI & Data",
    level: "All Levels",
    price: 0,
    ratings: 4.8,
    duration: "10h 05m",
    lessons: 34,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-system-design",
    title: "Distributed Systems & High-Scale Architecture",
    subtitle: "Load balancing, queues, idempotency, sharding, and observability.",
    category: "Full-Stack",
    level: "Advanced",
    price: 69,
    ratings: 4.9,
    duration: "15h 00m",
    lessons: 52,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-docker-ci",
    title: "Docker, Kubernetes & Zero-Downtime CI/CD",
    subtitle: "Multi-stage builds, health checks, secrets, and rollback strategies.",
    category: "Backend",
    level: "Intermediate",
    price: 45,
    ratings: 4.7,
    duration: "9h 50m",
    lessons: 33,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-design-systems",
    title: "Tailwind v4 & Component Design Systems",
    subtitle: "Tokens, dark mode theming, compound patterns, and documentation.",
    category: "Frontend",
    level: "Intermediate",
    price: 29,
    ratings: 4.8,
    duration: "7h 40m",
    lessons: 24,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",
    },
  },
  {
    _id: "demo-ml-ops",
    title: "Model Evaluation, Vector Search & MLOps",
    subtitle: "Latency tuning, drift monitoring, batch inference, and cost control.",
    category: "AI & Data",
    level: "Advanced",
    price: 55,
    ratings: 4.9,
    duration: "11h 55m",
    lessons: 39,
    demo: true,
    thumbnail: {
      url: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    },
  },
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<ICourse[]>(CATALOG_COURSES);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"featured" | "rating" | "price-asc">("featured");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!API_BASE) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${API_BASE.replace(/\/$/, "")}/get-courses`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data?.courses) && data.courses.length > 0) {
          setCourses(data.courses);
        }
      } catch {
        // Keep curated catalog silently on offline/demo builds
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const base = courses.filter((c) => {
      const okCat =
        category === "All" ||
        (c.category || "").toLowerCase() === category.toLowerCase();
      const q = query.trim().toLowerCase();
      const okQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.subtitle || "").toLowerCase().includes(q) ||
        (c.category || "").toLowerCase().includes(q);
      return okCat && okQ;
    });

    if (sortBy === "rating") {
      return [...base].sort((a, b) => (b.ratings ?? 0) - (a.ratings ?? 0));
    }
    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    }
    return base;
  }, [courses, category, query, sortBy]);

  return (
    <div className="flex min-h-screen flex-col  bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <section className="border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/80 via-white to-white dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              SkillForge Catalog
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore Courses
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Structured engineering tracks, hands-on lessons, transparent pricing, and instant classroom access.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row md:w-auto">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, topic, stack..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:w-72"
            />
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "rating" | "price-asc")
              }
              aria-label="Sort courses"
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="featured">Featured</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {filtered.length} {filtered.length === 1 ? "course" : "courses"}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-slate-200/70 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-medium">No courses match that filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <Link
                key={course._id}
                href={course.demo ? "/courses" : `/course/${course._id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {course.thumbnail?.url && (
                    <img
                      src={course.thumbnail.url}
                      alt={course.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                    {course.duration || "Self-paced"}
                  </span>
                  {course.lessons ? (
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-900 dark:bg-slate-900/90 dark:text-slate-100">
                      {course.lessons} lessons
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">
                        {course.category || "General"}
                      </span>
                      <span>{course.level || "All Levels"}</span>
                    </div>
                    <h2 className="line-clamp-1 text-base font-semibold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {course.title}
                    </h2>
                    {course.subtitle ? (
                      <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {course.subtitle}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold dark:border-slate-800">
                    <span>{course.price ? `$${course.price}` : "Free"}</span>
                    <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                      ★ {(course.ratings ?? 4.8).toFixed(1)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
          <Footer />
    </div>
  );
}
