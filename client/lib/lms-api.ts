export type UserRole = "student" | "instructor" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface CourseItem {
  id: string;
  title: string;
  category: "Frontend" | "Backend" | "Full-Stack" | "AI & Data";
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  status: "Draft" | "Published";
  rating: number;
  enrolledCount: number;
  progressPercent?: number;
  ownerId?: string;
}

export interface OrderItem {
  id: string;
  courseTitle: string;
  studentEmail: string;
  amount: number;
  status: "Paid" | "Pending" | "Refunded";
}

export interface NotificationItem {
  id: string;
  message: string;
  read: boolean;
}

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

export const FALLBACK_COURSES: CourseItem[] = [
  {
    id: "mern-arch",
    title: "Full-Stack MERN & TypeScript Architecture",
    category: "Full-Stack",
    level: "Intermediate",
    price: 49,
    status: "Published",
    rating: 4.9,
    enrolledCount: 620,
    progressPercent: 45,
  },
  {
    id: "rag-llm",
    title: "Applied LLM Engineering & RAG Pipelines",
    category: "AI & Data",
    level: "Advanced",
    price: 59,
    status: "Published",
    rating: 4.8,
    enrolledCount: 410,
    progressPercent: 20,
  },
  {
    id: "jwt-rbac",
    title: "Node.js, JWT/RBAC & MongoDB Production APIs",
    category: "Backend",
    level: "Intermediate",
    price: 39,
    status: "Draft",
    rating: 4.7,
    enrolledCount: 190,
  },
  {
    id: "nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    category: "Frontend",
    level: "Beginner",
    price: 0,
    status: "Published",
    rating: 4.9,
    enrolledCount: 890,
    progressPercent: 100,
  },
];

async function safeJson<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
      ...init,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchSessionUser(): Promise<AuthUser | null> {
  const data = await safeJson<{ user?: AuthUser }>("/api/v1/me");
  return data?.user ?? null;
}

export async function fetchCatalogCourses(params?: {
  q?: string;
  category?: string;
  level?: string;
  sort?: "rating" | "price-asc" | "newest";
}): Promise<CourseItem[]> {
  const query = new URLSearchParams();
  if (params?.q) query.set("q", params.q);
  if (params?.category && params.category !== "All") query.set("category", params.category);
  if (params?.level && params.level !== "All") query.set("level", params.level);
  if (params?.sort) query.set("sort", params.sort);

  const qs = query.toString();
  const data = await safeJson<{ courses?: CourseItem[] }>(`/api/v1/courses${qs ? `?${qs}` : ""}`);
  const list = data?.courses ?? FALLBACK_COURSES;

  const qLower = (params?.q ?? "").trim().toLowerCase();
  const filtered = list.filter((c) => {
    const matchQ = !qLower || c.title.toLowerCase().includes(qLower);
    const matchCat = !params?.category || params.category === "All" || c.category === params.category;
    const matchLvl = !params?.level || params.level === "All" || c.level === params.level;
    return matchQ && matchCat && matchLvl;
  });

  if (params?.sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
  if (params?.sort === "rating") return [...filtered].sort((a, b) => b.rating - a.rating);
  return filtered;
}

export async function toggleCoursePublish(courseId: string, nextStatus: "Draft" | "Published") {
  return safeJson<{ ok: boolean }>(`/api/v1/courses/${courseId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: nextStatus }),
  });
}

export async function fetchOrders(): Promise<OrderItem[]> {
  const data = await safeJson<{ orders?: OrderItem[] }>("/api/v1/admin/orders");
  return (
    data?.orders ?? [
      { id: "ord-101", courseTitle: "Full-Stack MERN & TypeScript Architecture", studentEmail: "student@skillforge.dev", amount: 49, status: "Paid" },
      { id: "ord-102", courseTitle: "Applied LLM Engineering & RAG Pipelines", studentEmail: "learner@skillforge.dev", amount: 59, status: "Pending" },
    ]
  );
}

export async function fetchNotifications(): Promise<NotificationItem[]> {
  const data = await safeJson<{ notifications?: NotificationItem[] }>("/api/v1/notifications");
  return (
    data?.notifications ?? [
      { id: "n-1", message: "4 urgent Q&A threads waiting for instructor reply", read: false },
      { id: "n-2", message: "New enrollment on Next.js App Router & Accessible UI Systems", read: true },
    ]
  );
}

export function getRoleDashboardRoute(role?: UserRole | null): string {
  if (role === "admin") return "/admin";
  if (role === "instructor") return "/instructor";
  return "/my-courses";
}
