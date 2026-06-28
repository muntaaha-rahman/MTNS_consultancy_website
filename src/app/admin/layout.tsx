"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { getMe, UserResponse } from "@/lib/api";
import { isLoggedIn, getAccessToken, clearTokens } from "@/lib/auth";

const NAV = [
  { label: "Overview",      href: "/admin",               icon: "📊" },
  { label: "Countries",     href: "/admin/countries",     icon: "🌍" },
  { label: "Universities",  href: "/admin/universities",  icon: "🏛️" },
  { label: "Courses",       href: "/admin/courses",       icon: "🎓" },
  { label: "Scholarships",  href: "/admin/scholarships",  icon: "🏆" },
  { label: "Professors",    href: "/admin/professors",    icon: "👨‍🏫" },
  { label: "Research",      href: "/admin/research",      icon: "🔬" },
  { label: "Internships",   href: "/admin/internships",   icon: "💼" },
  { label: "Students",      href: "/admin/students",      icon: "👥" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) { router.replace("/login"); return; }
    const token = getAccessToken()!;
    getMe(token)
      .then((u) => {
        if (u.user_type !== "mtns_employee") { router.replace("/dashboard"); return; }
        setUser(u);
      })
      .catch(() => { clearTokens(); router.replace("/login"); })
      .finally(() => setChecking(false));
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0F172A" }}>
        <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen" style={{ background: "#0F172A" }}>
      {/* Sidebar */}
      <aside
        className="w-60 shrink-0 flex flex-col"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
          background: "rgba(255,255,255,0.03)",
          borderRight: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="px-5 pt-6 pb-4">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="text-xl font-black gradient-text">MTNS</span>
            <span className="text-[9px] font-semibold tracking-[0.25em] uppercase text-white/30 mt-0.5">Admin Panel</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 pb-4 space-y-0.5">
          {NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: active ? "rgba(99,102,241,0.20)" : "transparent",
                  color: active ? "#c7d2fe" : "rgba(255,255,255,0.45)",
                  border: active ? "1px solid rgba(99,102,241,0.25)" : "1px solid transparent",
                }}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mx-3 mb-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-2.5 mb-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
              style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
            >
              {user.first_name[0]}{user.last_name[0]}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate">{user.first_name} {user.last_name}</p>
              <p className="text-white/35 text-[10px] truncate">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard" className="flex-1 text-center text-white/40 hover:text-white text-[11px] font-medium transition-colors py-1">
              Dashboard
            </Link>
            <button
              onClick={() => { clearTokens(); router.push("/"); }}
              className="flex-1 text-white/40 hover:text-red-400 text-[11px] font-medium transition-colors py-1"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
