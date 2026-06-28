"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getCountries, getUniversities, getCourses, getScholarships,
  getProfessors, getResearch, getInternships, getStudents,
} from "@/lib/api";
import { getAccessToken } from "@/lib/auth";

const SECTIONS = [
  { label: "Countries",    href: "/admin/countries",    icon: "🌍", color: "#06b6d4", key: "countries"    },
  { label: "Universities", href: "/admin/universities", icon: "🏛️", color: "#4f46e5", key: "universities" },
  { label: "Courses",      href: "/admin/courses",      icon: "🎓", color: "#7c3aed", key: "courses"      },
  { label: "Scholarships", href: "/admin/scholarships", icon: "🏆", color: "#10b981", key: "scholarships" },
  { label: "Professors",   href: "/admin/professors",   icon: "👨‍🏫", color: "#f59e0b", key: "professors"   },
  { label: "Research",     href: "/admin/research",     icon: "🔬", color: "#8b5cf6", key: "research"     },
  { label: "Internships",  href: "/admin/internships",  icon: "💼", color: "#f97316", key: "internships"  },
  { label: "Students",     href: "/admin/students",     icon: "👥", color: "#ec4899", key: "students"     },
];

export default function AdminOverview() {
  const [counts, setCounts] = useState<Record<string, number | null>>({});
  const token = getAccessToken() ?? "";

  useEffect(() => {
    const size = 1;
    Promise.all([
      getCountries({ size }).catch(() => null),
      getUniversities({ size }).catch(() => null),
      getCourses({ size }).catch(() => null),
      getScholarships({ size }).catch(() => null),
      getProfessors({ size }).catch(() => null),
      getResearch({ size }).catch(() => null),
      getInternships({ size }).catch(() => null),
      getStudents(token, { size }).catch(() => null),
    ]).then(([c, u, co, s, p, r, i, st]) => {
      setCounts({
        countries:    c?.total    ?? null,
        universities: u?.total    ?? null,
        courses:      co?.total   ?? null,
        scholarships: s?.total    ?? null,
        professors:   p?.total    ?? null,
        research:     r?.total    ?? null,
        internships:  i?.total    ?? null,
        students:     st?.total   ?? null,
      });
    });
  }, [token]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-white font-black text-3xl mb-1">Admin Overview</h1>
        <p className="text-white/45 text-sm">Manage all MTNS Consultancy data from here.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SECTIONS.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            className="group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
              style={{ background: `${s.color}20` }}
            >
              {s.icon}
            </div>
            <p className="text-3xl font-black text-white mb-0.5">
              {counts[s.key] !== undefined && counts[s.key] !== null
                ? counts[s.key]!.toLocaleString()
                : "—"}
            </p>
            <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{s.label}</p>
            <p className="text-indigo-400/60 text-[11px] mt-2 group-hover:text-indigo-400 transition-colors">Manage →</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <h2 className="text-white font-black mb-4">Quick Links</h2>
        <div className="flex flex-wrap gap-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.key}
              href={s.href}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)" }}
            >
              {s.icon} {s.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
