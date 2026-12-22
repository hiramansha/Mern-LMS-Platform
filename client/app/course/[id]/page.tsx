"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";

function CourseDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";

  return (
    <main className="min-h-screen">
      <Header />
      <section className="max-w-4xl mx-auto px-6 py-10 space-y-4">
        <h1 className="text-2xl font-bold">Course Overview</h1>
        <p className="text-sm text-slate-500">Course ID: {id}</p>
        <Link href={`/course-access/${id}`} className="underline text-sm">
          Open Course Access
        </Link>
      </section>
    </main>
  );
}

export default function CourseDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading course...</div>}>
      <CourseDetailContent />
    </Suspense>
  );
}
