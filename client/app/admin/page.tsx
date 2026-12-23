"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchCatalogCourses,
  fetchNotifications,
  fetchOrders,
  getRoleDashboardRoute,
  type CourseItem,
  type NotificationItem,
  type OrderItem,
} from "@/lib/lms-api";

export default function AdminDashboardPage() {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([fetchCatalogCourses(), fetchOrders(), fetchNotifications()]).then(
      ([courseList, orderList, notifList]) => {
        if (!active) return;
        setCourses(courseList);
        setOrders(orderList);
        setNotifications(notifList);
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  function markRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  const unreadCount = notifications.filter((n) => !n.read).length;
  const revenue = orders
    .filter((o) => o.status === "Paid")
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm opacity-75">
            {courses.length} courses · ${revenue} paid revenue · {unreadCount} unread alerts
          </p>
        </div>
        <div className="flex gap-3 text-sm">
          <Link href="/courses" className="underline">Catalog</Link>
          <Link href={getRoleDashboardRoute("student")} className="underline">Student</Link>
          <Link href={getRoleDashboardRoute("instructor")} className="underline">Instructor</Link>
        </div>
      </div>

      {loading ? (
        <p className="text-sm opacity-75">Loading admin telemetry...</p>
      ) : (
        <>
          <section className="space-y-3">
            <h2 className="text-lg font-medium">Orders</h2>
            <div className="grid gap-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between rounded border p-4 text-sm"
                >
                  <div>
                    <p className="font-medium">{order.courseTitle}</p>
                    <p className="text-xs opacity-75">{order.studentEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.amount}</p>
                    <p className="text-xs opacity-75">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium">Notifications ({unreadCount} unread)</h2>
            <div className="grid gap-3">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded border p-4 text-sm"
                >
                  <p className={item.read ? "opacity-70" : "font-medium"}>
                    {item.message}
                  </p>
                  {!item.read && (
                    <button
                      type="button"
                      onClick={() => markRead(item.id)}
                      className="rounded border px-3 py-1 text-xs"
                    >
                      Mark read
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
