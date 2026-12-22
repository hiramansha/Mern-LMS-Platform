"use client";
import Link from "next/link";
export default function AdminSidebar(){return (<aside className="w-full md:w-60 shrink-0 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2"><p className="text-xs font-semibold uppercase text-slate-400 px-3">Admin</p><Link href="/admin" className="block px-3 py-2 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Dashboard</Link><Link href="/admin/create-course" className="block px-3 py-2 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Create Course</Link></aside>);}
