"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  return (<main className="min-h-screen"><Header /><section className="max-w-4xl mx-auto px-6 py-10 space-y-4"><h1 className="text-2xl font-bold">Course Overview</h1><p className="text-sm text-slate-500">Course ID: {id}</p><Link href={`/course-access/${id}`} className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">Open Classroom</Link></section></main>);
}
