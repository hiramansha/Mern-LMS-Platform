"use client";

import CourseCard, { type ICourseSummary } from "./course/CourseCard";

export type ICourseItem = ICourseSummary;

export default function Courses({ courses = [] }: { courses?: ICourseSummary[] }) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Courses</h2>
        <p className="text-sm text-slate-500">Browse courses and start learning.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((item) => (
          <CourseCard key={item._id} course={item} />
        ))}
      </div>
    </section>
  );
}
