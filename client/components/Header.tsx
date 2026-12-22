import ThemeToggle from "./ThemeToggle";
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import LoginModal from "@/components/auth/LoginModal";
import SignupModal from "@/components/auth/SignupModal";
import OtpModal from "@/components/auth/OtpModal";

const emptySubscribe = () => () => {};

export default function Header() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [authModal, setAuthModal] = useState<"login" | "signup" | "otp" | null>(null);
  const [otpToken, setOtpToken] = useState("");

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
          SkillForge
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/courses" className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400">
            Courses
          </Link>
          <Link href="/admin" className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400">
            Admin
          </Link>
          <button
            type="button"
            onClick={() => setAuthModal("login")}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium"
          >
            Login
          </button>
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          )}
        </nav>
      </header>

      {authModal === "login" && (
        <LoginModal
          onClose={() => setAuthModal(null)}
          onSwitchSignup={() => setAuthModal("signup")}
        />
      )}
      {authModal === "signup" && (
        <SignupModal
          onClose={() => setAuthModal(null)}
          onRegistered={(token) => {
            setOtpToken(token);
            setAuthModal("otp");
          }}
        />
      )}
      {authModal === "otp" && (
        <OtpModal token={otpToken} onClose={() => setAuthModal(null)} />
      )}
    </>
  );
}
