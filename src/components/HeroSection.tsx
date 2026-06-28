"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCountries, Country } from "@/lib/api";

const TYPES = ["All", "MSc", "PhD", "Research", "Scholarship", "Accommodation", "Remote"];

const SUBJECTS = [
  "Computer Science", "Engineering", "Data Science & AI", "Medicine",
  "Public Health", "Business & Management", "Economics", "Social Sciences",
  "Physics", "Chemistry", "Biology", "Mathematics", "Education",
  "Law", "Architecture", "Environmental Science", "Psychology",
  "Political Science", "Biotechnology", "Neuroscience",
];

const BADGES = [
  { emoji: "🎓", text: "500+ Scholarships",  top: "18%",    left: "5%",   delay: "0s",   dur: "3.8s" },
  { emoji: "🌍", text: "80+ Countries",       top: "22%",    right: "5%",  delay: "1.1s", dur: "4.2s" },
  { emoji: "🔬", text: "Research Grants",     bottom: "28%", left: "3.5%", delay: "0.6s", dur: "3.4s" },
  { emoji: "💻", text: "Remote Learning",     bottom: "32%", right: "4%",  delay: "1.7s", dur: "4.6s" },
];

const QUICK_STATS = [
  { val: "500+",   label: "Opportunities" },
  { val: "1,200+", label: "Students Helped" },
  { val: "80+",    label: "Universities" },
  { val: "60+",    label: "Countries" },
];

export default function HeroSection() {
  const router = useRouter();
  const [type, setType] = useState("All");
  const [country, setCountry] = useState("");
  const [subject, setSubject] = useState("");
  const [countries, setCountries] = useState<Country[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(true);

  useEffect(() => {
    getCountries({ size: 100 })
      .then((data) => setCountries(data.items))
      .catch(() => {/* fail silently */})
      .finally(() => setLoadingCountries(false));
  }, []);

  function handleSearch() {
    const params = new URLSearchParams();
    if (type && type !== "All") params.set("type", type.toLowerCase());
    if (country) params.set("country", country);
    if (subject) params.set("subject", subject);
    router.push(`/opportunities?${params.toString()}`);
  }

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: "#0F172A" }}
    >
      {/* ── Animated blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full blur-[120px] animate-float"
          style={{ background: "rgba(99,102,241,0.28)", animationDuration: "6s" }} />
        <div className="absolute top-40 -right-10 w-[450px] h-[450px] rounded-full blur-[100px] animate-float"
          style={{ background: "rgba(124,58,237,0.18)", animationDelay: "2s", animationDuration: "5s" }} />
        <div className="absolute bottom-20 left-1/3 w-[380px] h-[380px] rounded-full blur-[90px] animate-float"
          style={{ background: "rgba(6,182,212,0.14)", animationDelay: "1s", animationDuration: "7s" }} />
        <div className="absolute -bottom-20 right-10 w-[300px] h-[300px] rounded-full blur-[80px] animate-float"
          style={{ background: "rgba(249,115,22,0.10)", animationDelay: "3s", animationDuration: "5.5s" }} />
      </div>

      {/* ── Dot grid ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* ── Rotating decorative rings ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/5 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-indigo-500/10 pointer-events-none"
        style={{ animation: "spinSlow 30s linear infinite reverse" }} />

      {/* ── Floating badges (desktop) ── */}
      {BADGES.map((b, i) => (
        <div
          key={i}
          className="absolute hidden lg:flex items-center gap-2 backdrop-blur-md text-white text-xs font-semibold px-4 py-2.5 rounded-full animate-float shadow-lg"
          style={{
            top: b.top, bottom: b.bottom, left: b.left, right: b.right,
            animationDelay: b.delay,
            animationDuration: b.dur,
            background: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.18)",
          } as React.CSSProperties}
        >
          <span className="text-sm">{b.emoji}</span>
          <span>{b.text}</span>
        </div>
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 py-28 text-center">

        {/* Label */}
        <div
          className="inline-flex items-center gap-2 text-indigo-300 text-xs font-bold px-5 py-2 rounded-full mb-8"
          style={{
            animation: "fadeSlide 0.6s ease-out both",
            background: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.35)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          #1 Research Consultancy for Students
        </div>

        {/* Headline */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white max-w-5xl leading-[1.05] mb-6"
          style={{ animation: "fadeSlide 0.6s ease-out 100ms both" }}
        >
          Your Gateway to
          <br />
          <span className="gradient-text">World-Class Research</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
          style={{ animation: "fadeSlide 0.6s ease-out 200ms both" }}
        >
          Discover <strong className="text-white/85">MSc</strong>, <strong className="text-white/85">PhD</strong>, research positions,
          scholarships, accommodation and remote learning across{" "}
          <strong className="text-white/85">80+ countries</strong>.
        </p>

        {/* ── Search box ── */}
        <div
          className="w-full max-w-4xl"
          style={{ animation: "fadeSlide 0.6s ease-out 300ms both" }}
        >
          <div
            className="rounded-2xl p-2 shadow-2xl"
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            {/* Type tabs */}
            <div className="flex gap-1 flex-wrap px-2 pt-2 pb-3 mb-2"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.10)" }}>
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                    type === t
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/50"
                      : "text-white/55 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {/* Inputs */}
            <div className="flex flex-col sm:flex-row gap-2 p-1">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="flex-1 rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all cursor-pointer text-white"
                style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)" }}
                disabled={loadingCountries}
              >
                <option value="" className="text-gray-900 bg-white">
                  {loadingCountries ? "Loading..." : "🌍  Search by Country"}
                </option>
                {countries.map((c) => (
                  <option key={c.id} value={c.name} className="text-gray-900 bg-white">
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all cursor-pointer text-white"
                style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)" }}
              >
                <option value="" className="text-gray-900 bg-white">📚  Search by Subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s} className="text-gray-900 bg-white">{s}</option>
                ))}
              </select>
              <button
                onClick={handleSearch}
                className="bg-indigo-600 hover:bg-violet-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-95 text-sm whitespace-nowrap shadow-lg shadow-indigo-600/40 animate-glow-pulse"
              >
                Search Now →
              </button>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div
          className="flex flex-wrap gap-10 justify-center mt-14"
          style={{ animation: "fadeSlide 0.6s ease-out 450ms both" }}
        >
          {QUICK_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-white">{s.val}</p>
              <p className="text-white/40 text-[11px] mt-1 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-1 text-white/30 text-xs animate-float" style={{ animationDuration: "2s" }}>
          <span>Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path d="M0 60L1440 60L1440 30C1080 56 720 4 360 30C180 43 90 50 0 30L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
