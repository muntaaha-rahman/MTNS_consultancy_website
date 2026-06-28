"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isLoggedIn, clearTokens, getAccessToken } from "@/lib/auth";
import { getMe } from "@/lib/api";

const navLinks = [
  { label: "Home",                        href: "/" },
  { label: "Scholarships & Fellowships",  href: "/scholarships" },
  { label: "Consultancy",                 href: "/consultancy" },
  { label: "Research Jobs & Internships", href: "/jobs" },
  { label: "Conferences",                 href: "/conferences" },
  { label: "Blog",                        href: "/blog" },
  { label: "Resources",                   href: "/resources" },
];

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    setScrolled(window.scrollY > 20);

    const authed = isLoggedIn();
    setLoggedIn(authed);
    if (authed) {
      const t = getAccessToken()!;
      getMe(t).then(u => setIsAdmin(u.user_type === "mtns_employee")).catch(() => {});
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLogout() {
    clearTokens();
    setLoggedIn(false);
    router.push("/");
  }

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={scrolled
        ? { background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)", boxShadow: "0 1px 16px rgba(0,0,0,0.08)", borderBottom: "1px solid #f1f5f9" }
        : { background: "rgba(15,23,42,0.80)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none shrink-0">
            <span className="text-2xl font-black tracking-tight gradient-text">MTNS</span>
            <span className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${scrolled ? "text-slate-400" : "text-white/40"}`}>
              Research Consultancy
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-5">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-sm font-medium whitespace-nowrap transition-colors group ${
                  scrolled ? "text-slate-600 hover:text-indigo-600" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300 rounded-full" />
              </Link>
            ))}
          </div>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3 shrink-0">
            {loggedIn ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="hidden sm:inline-flex items-center text-sm font-bold px-4 py-2 rounded-full border transition-all duration-200 hover:scale-[1.03] active:scale-95"
                    style={{ borderColor: "rgba(124,58,237,0.5)", color: "#c4b5fd", background: "rgba(124,58,237,0.12)" }}
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="hidden sm:inline-flex items-center bg-indigo-600 text-white text-sm font-bold px-5 py-2 rounded-full hover:bg-violet-600 transition-all duration-200 shadow-lg shadow-indigo-600/30 hover:scale-[1.03] active:scale-95"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className={`hidden sm:inline-flex items-center text-sm font-bold px-4 py-2 rounded-full border transition-all duration-200 hover:scale-[1.03] active:scale-95 ${
                    scrolled
                      ? "border-slate-200 text-slate-600 hover:bg-slate-50"
                      : "border-white/20 text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center bg-indigo-600 text-white text-sm font-bold px-5 py-2 rounded-full hover:bg-violet-600 transition-all duration-200 shadow-lg shadow-indigo-600/30 hover:scale-[1.03] active:scale-95"
              >
                Get Started
              </Link>
            )}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className={`xl:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-slate-500 hover:text-indigo-600 hover:bg-slate-100" : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            className="xl:hidden py-4 space-y-1"
            style={scrolled
              ? { borderTop: "1px solid #f1f5f9", background: "white" }
              : { borderTop: "1px solid rgba(255,255,255,0.10)", background: "rgba(15,23,42,0.96)", backdropFilter: "blur(12px)" }
            }
          >
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  scrolled
                    ? "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-2 px-1 space-y-2">
              {loggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="block text-center bg-indigo-600 text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-violet-600 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { setOpen(false); handleLogout(); }}
                    className={`block w-full text-center text-sm font-bold px-5 py-2.5 rounded-full border transition-colors ${
                      scrolled
                        ? "border-slate-200 text-slate-600"
                        : "border-white/20 text-white/70"
                    }`}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block text-center bg-indigo-600 text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-violet-600 transition-colors"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
