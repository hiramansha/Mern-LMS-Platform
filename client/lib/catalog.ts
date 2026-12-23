export interface ILecture {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  isPreview?: boolean;
}

export interface IChapter {
  id: string;
  title: string;
  lectures: ILecture[];
}

export interface ICourseDetail {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  level: string;
  instructor: string;
  price: number;
  offerPrice: number;
  ratings: number;
  enrolledCount: number;
  thumbnail: string;
  chapters: IChapter[];
}

export const COURSE_DETAILS: ICourseDetail[] = [
  {
    id: "demo-mern-lms",
    title: "Full-Stack MERN & TypeScript Architecture",
    subtitle: "OTP/JWT auth, RBAC, Redis caching, orders, and production deploy.",
    category: "Full-Stack",
    level: "Intermediate",
    instructor: "Hira Mansha",
    price: 79,
    offerPrice: 49,
    ratings: 4.9,
    enrolledCount: 1240,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    chapters: [
      {
        id: "ch-1",
        title: "Project Setup & Auth Flow",
        lectures: [
          { id: "l-1", title: "Monorepo Structure & Env Config", duration: "11:20", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isPreview: true },
          { id: "l-2", title: "JWT Access/Refresh Cookies & RBAC", duration: "18:45", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
        ],
      },
      {
        id: "ch-2",
        title: "Courses, Orders & Analytics",
        lectures: [
          { id: "l-3", title: "Course Schema & Redis Cache", duration: "16:10", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
        ],
      },
    ],
  },
  {
    id: "demo-nextjs-ui",
    title: "Next.js App Router & Accessible UI Systems",
    subtitle: "Server/client boundaries, design tokens, dark mode, and SEO.",
    category: "Frontend",
    level: "All Levels",
    instructor: "SkillForge Team",
    price: 49,
    offerPrice: 0,
    ratings: 4.8,
    enrolledCount: 2150,
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    chapters: [
      {
        id: "ch-ui-1",
        title: "App Router Foundations",
        lectures: [
          { id: "l-ui-1", title: "Layouts, Streaming & Error Boundaries", duration: "14:05", videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isPreview: true },
        ],
      },
    ],
  },
];

export function getCourseById(id: string): ICourseDetail {
  return COURSE_DETAILS.find((c) => c.id === id) || COURSE_DETAILS[0];
}
