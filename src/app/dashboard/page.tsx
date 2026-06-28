"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getMe, getCountries, getCourses, getScholarships, getResearch, UserResponse } from "@/lib/api";
import { isLoggedIn, getAccessToken, clearTokens } from "@/lib/auth";

interface StatCard {
  label: string;
  value: number | null;
  icon: string;
  color: string;
  href: string;
}

const QUICK_ACTIONS = [
  {
    title: "Browse Courses",
    desc: "Find MSc, PhD and undergraduate programs",
    icon: "🎓",
    href: "/opportunities?type=courses",
    grad: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    shadow: "rgba(79,70,229,0.35)",
  },
  {
    title: "Scholarships",
    desc: "Discover funding opportunities worldwide",
    icon: "🏆",
    href: "/opportunities?type=scholarships",
    grad: "linear-gradient(135deg, #10b981, #059669)",
    shadow: "rgba(16,185,129,0.35)",
  },
  {
    title: "Research Positions",
    desc: "Find labs and research fellowships",
    icon: "🔬",
    href: "/opportunities?type=research",
    grad: "linear-gradient(135deg, #7c3aed, #9333ea)",
    shadow: "rgba(124,58,237,0.35)",
  },
  {
    title: "Internships",
    desc: "Explore internship programs globally",
    icon: "💼",
    href: "/opportunities?type=internships",
    grad: "linear-gradient(135deg, #f97316, #f43f5e)",
    shadow: "rgba(249,115,22,0.35)",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [stats, setStats] = useState<StatCard[]>([
    { label: "Countries", value: null, icon: "🌍", color: "#06b6d4", href: "/opportunities" },
    { label: "Courses",   value: null, icon: "🎓", color: "#4f46e5", href: "/opportunities?type=courses" },
    { label: "Scholarships", value: null, icon: "🏆", color: "#10b981", href: "/opportunities?type=scholarships" },
    { label: "Research",  value: null, icon: "🔬", color: "#7c3aed", href: "/opportunities?type=research" },
  ]);
  const [loadingUser, setLoadingUser] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }

    const token = getAccessToken()!;

    // Fetch user info
    getMe(token)
      .then(setUser)
      .catch(() => {
        // Token may be expired — log out
        clearTokens();
        router.replace("/login");
      })
      .finally(() => setLoadingUser(false));

    // Fetch stat counts (size=1, use total field)
    Promise.all([
      getCountries({ size: 1 }).catch(() => null),
      getCourses({ size: 1 }).catch(() => null),
      getScholarships({ size: 1 }).catch(() => null),
      getResearch({ size: 1 }).catch(() => null),
    ]).then(([countries, courses, scholarships, research]) => {
      setStats([
        { label: "Countries",    value: countries?.total    ?? null, icon: "🌍", color: "#06b6d4", href: "/opportunities" },
        { label: "Courses",      value: courses?.total      ?? null, icon: "🎓", color: "#4f46e5", href: "/opportunities?type=courses" },
        { label: "Scholarships", value: scholarships?.total ?? null, icon: "🏆", color: "#10b981", href: "/opportunities?type=scholarships" },
        { label: "Research",     value: research?.total     ?? null, icon: "🔬", color: "#7c3aed", href: "/opportunities?type=research" },
      ]);
    }).catch(() => {
      setError("Could not load statistics.");
    });
  }, [router]);

  function handleLogout() {
    clearTokens();
    router.push("/");
  }

  if (loadingUser) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#0F172A" }}
      >
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-white/50 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#0F172A", minHeight: "100vh" }}>

      {/* Top nav strip */}
      <div
        className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{
          background: "rgba(15,23,42,0.96)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Link href="/" className="flex flex-col leading-none shrink-0">
          <span className="text-2xl font-black gradient-text">MTNS</span>
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40">
            Research Consultancy
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/opportunities"
            className="hidden sm:inline-flex text-white/60 hover:text-white text-sm font-medium transition-colors"
          >
            Browse Opportunities
          </Link>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-full text-sm font-bold text-white/70 hover:text-white transition-all hover:bg-white/10 border border-white/15"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Welcome header */}
        <div className="mb-12">
          <div className="relative overflow-hidden rounded-2xl p-8 md:p-10"
            style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #06b6d4 100%)" }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[60px] pointer-events-none"
              style={{ background: "rgba(255,255,255,0.10)" }} />
            <div className="relative z-10">
              <p className="text-white/60 text-sm font-semibold mb-1 uppercase tracking-widest">Dashboard</p>
              <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                Welcome back, {user?.first_name ?? "Student"}!
              </h1>
              <p className="text-white/65 text-sm">
                {user?.email} &middot; {user?.user_type === "mtns_employee" ? "MTNS Employee" : "Student"}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div
            className="rounded-xl px-4 py-3 mb-8 text-sm font-medium"
            style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)", color: "#fca5a5" }}
          >
            {error}
          </div>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {stats.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${s.color}25` }}
              >
                {s.icon}
              </div>
              <p className="text-3xl font-black text-white mb-1">
                {s.value !== null ? s.value.toLocaleString() : "—"}
              </p>
              <p className="text-white/45 text-xs font-semibold uppercase tracking-widest">{s.label}</p>
            </Link>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-6">
          <h2 className="text-white font-black text-xl mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUICK_ACTIONS.map((qa) => (
              <Link
                key={qa.title}
                href={qa.href}
                className="group relative overflow-hidden rounded-2xl text-white block transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{ background: qa.grad, boxShadow: `0 4px 24px ${qa.shadow}` }}
              >
                <div className="relative z-10 p-6">
                  <span className="text-4xl mb-4 block">{qa.icon}</span>
                  <h3 className="font-black text-base mb-1 leading-tight">{qa.title}</h3>
                  <p className="text-white/70 text-xs leading-relaxed mb-4">{qa.desc}</p>
                  <p className="text-white text-xs font-bold">Explore →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Logout (secondary) */}
        <div className="mt-12 text-center">
          <button
            onClick={handleLogout}
            className="text-white/30 hover:text-white/60 text-sm transition-colors"
          >
            Sign out of your account
          </button>
        </div>
      </div>
    </div>
  );
}
