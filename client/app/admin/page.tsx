"use client";
import Link from "next/link";
import Header from "@/components/Header";
export default function AdminPage() {
  return (<main className="min-h-screen"><Header /><section className="max-w-5xl mx-auto px-6 py-10 space-y-4"><h1 className="text-2xl font-bold">Admin Dashboard</h1><Link href="/courses" className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">View Courses</Link></section></main>);
}
