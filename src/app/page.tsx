import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollReveal from "@/components/ScrollReveal";
import NewsletterForm from "@/components/NewsletterForm";
import SubjectCloud from "@/components/SubjectCloud";
import Navbar from "@/components/Navbar";

// ── Data ─────────────────────────────────────────────────────────────────────

const categories = [
  {
    icon: "🎓", title: "MSc Programs", count: "124",
    desc: "Browse master's degrees at leading universities across Europe, Asia, North America and beyond.",
    grad: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    shadow: "rgba(99,102,241,0.4)",
    href: "/msc",
  },
  {
    icon: "🔬", title: "PhD Opportunities", count: "98",
    desc: "Find fully-funded doctoral programs and PhD scholarships in your research field.",
    grad: "linear-gradient(135deg, #7c3aed, #9333ea)",
    shadow: "rgba(124,58,237,0.4)",
    href: "/phd",
  },
  {
    icon: "🧪", title: "Research Positions", count: "76",
    desc: "Postdoc fellowships, research grants, and lab positions at top global institutions.",
    grad: "linear-gradient(135deg, #06b6d4, #0284c7)",
    shadow: "rgba(6,182,212,0.4)",
    href: "/research",
  },
  {
    icon: "🏆", title: "Scholarships", count: "205",
    desc: "Fully-funded and partial scholarships for international students at every level.",
    grad: "linear-gradient(135deg, #f59e0b, #f97316)",
    shadow: "rgba(245,158,11,0.4)",
    href: "/scholarships",
  },
  {
    icon: "🏠", title: "Accommodation", count: "340",
    desc: "Verified student housing listings in 60+ countries — dormitories, flats, and homestays.",
    grad: "linear-gradient(135deg, #10b981, #059669)",
    shadow: "rgba(16,185,129,0.4)",
    href: "/accommodation",
  },
  {
    icon: "💻", title: "Remote Learning", count: "189",
    desc: "Online master's, MOOCs, virtual internships and e-learning programs worldwide.",
    grad: "linear-gradient(135deg, #f97316, #f43f5e)",
    shadow: "rgba(249,115,22,0.4)",
    href: "/remote",
  },
];

const countries = [
  { flag: "🇬🇧", name: "United Kingdom", count: 124 },
  { flag: "🇩🇪", name: "Germany",         count: 98  },
  { flag: "🇺🇸", name: "USA",             count: 210 },
  { flag: "🇨🇦", name: "Canada",          count: 87  },
  { flag: "🇦🇺", name: "Australia",       count: 65  },
  { flag: "🇳🇱", name: "Netherlands",     count: 56  },
  { flag: "🇸🇬", name: "Singapore",       count: 43  },
  { flag: "🇦🇪", name: "UAE",             count: 38  },
  { flag: "🇸🇪", name: "Sweden",          count: 47  },
  { flag: "🇫🇷", name: "France",          count: 72  },
  { flag: "🇯🇵", name: "Japan",           count: 34  },
  { flag: "🇶🇦", name: "Qatar",           count: 29  },
];

const subjects = [
  { label: "Computer Science",       count: 89,  bg: "#4f46e5", color: "#fff" },
  { label: "Engineering",            count: 76,  bg: "#7c3aed", color: "#fff" },
  { label: "Data Science & AI",      count: 64,  bg: "#06b6d4", color: "#fff" },
  { label: "Medicine & Health",      count: 52,  bg: "#10b981", color: "#fff" },
  { label: "Business & Management",  count: 71,  bg: "#f59e0b", color: "#fff" },
  { label: "Physics",                count: 38,  bg: "#f97316", color: "#fff" },
  { label: "Chemistry",              count: 34,  bg: "#f43f5e", color: "#fff" },
  { label: "Biology",                count: 47,  bg: "#059669", color: "#fff" },
  { label: "Mathematics",            count: 29,  bg: "#6366f1", color: "#fff" },
  { label: "Social Sciences",        count: 56,  bg: "#8b5cf6", color: "#fff" },
  { label: "Environmental Science",  count: 42,  bg: "#0891b2", color: "#fff" },
  { label: "Economics",              count: 48,  bg: "#d97706", color: "#fff" },
  { label: "Psychology",             count: 33,  bg: "#db2777", color: "#fff" },
  { label: "Architecture",           count: 25,  bg: "#e11d48", color: "#fff" },
  { label: "Education",              count: 37,  bg: "#16a34a", color: "#fff" },
  { label: "Political Science",      count: 31,  bg: "#7c3aed", color: "#fff" },
  { label: "Law",                    count: 28,  bg: "#1d4ed8", color: "#fff" },
  { label: "Public Health",          count: 45,  bg: "#0284c7", color: "#fff" },
];

const opportunities = [
  {
    type: "PhD",
    headerGrad: "linear-gradient(135deg, #7c3aed, #9333ea)",
    headerIcon: "🎓",
    title: "DPhil in Computer Science",
    institution: "University of Oxford",
    country: "🇬🇧 United Kingdom",
    field: "Computer Science",
    deadline: "31 Jan 2027",
    funded: true,
    desc: "A fully-funded doctoral programme at one of the world's leading universities, covering AI, systems, and theory.",
  },
  {
    type: "MSc",
    headerGrad: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    headerIcon: "🏛️",
    title: "MSc Data Science & Machine Learning",
    institution: "ETH Zurich",
    country: "🇨🇭 Switzerland",
    field: "Data Science",
    deadline: "15 Feb 2027",
    funded: true,
    desc: "Two-year research-oriented master's at the world's top-ranked technical university, fully funded.",
  },
  {
    type: "Scholarship",
    headerGrad: "linear-gradient(135deg, #f59e0b, #f97316)",
    headerIcon: "🏆",
    title: "DAAD Graduate Research Scholarship",
    institution: "DAAD Germany",
    country: "🇩🇪 Germany",
    field: "All Disciplines",
    deadline: "20 Oct 2026",
    funded: true,
    desc: "Germany's most prestigious scholarship for international graduates. Covers tuition, living costs, and travel.",
  },
  {
    type: "Research",
    headerGrad: "linear-gradient(135deg, #06b6d4, #0284c7)",
    headerIcon: "🔬",
    title: "Postdoctoral Research Fellowship",
    institution: "NUS Singapore",
    country: "🇸🇬 Singapore",
    field: "Life Sciences",
    deadline: "30 Nov 2026",
    funded: true,
    desc: "A 2-year postdoc at Asia's top university with access to world-class research infrastructure.",
  },
  {
    type: "Remote",
    headerGrad: "linear-gradient(135deg, #f97316, #f43f5e)",
    headerIcon: "💻",
    title: "Online MBA – Global Business Track",
    institution: "University of London",
    country: "🇬🇧 UK (Online)",
    field: "Business & Management",
    deadline: "01 Sep 2026",
    funded: false,
    desc: "A flexible, accredited online MBA designed for working professionals across the globe.",
  },
  {
    type: "PhD",
    headerGrad: "linear-gradient(135deg, #10b981, #059669)",
    headerIcon: "🏛️",
    title: "KAUST PhD Fellowship in Engineering",
    institution: "King Abdullah Univ. of Science",
    country: "🇸🇦 Saudi Arabia",
    field: "Engineering",
    deadline: "15 Dec 2026",
    funded: true,
    desc: "Full scholarship including tuition, monthly stipend, housing, and health insurance for PhD candidates.",
  },
];

const stats = [
  { end: 1200, suffix: "+", label: "Students Guided",       sub: "success stories worldwide" },
  { end: 500,  suffix: "+", label: "Opportunities Listed",  sub: "across all categories" },
  { end: 80,   suffix: "+", label: "Partner Universities",  sub: "top global institutions" },
  { end: 60,   suffix: "+", label: "Countries Covered",     sub: "on 5 continents" },
];

const features = [
  {
    icon: "🎯",
    title: "Personalized Matching",
    desc: "We analyse your academic profile, research interests, and goals to match you with the best-fit opportunities worldwide.",
    color: "#4f46e5",
  },
  {
    icon: "💼",
    title: "Expert Guidance",
    desc: "Our team includes former researchers, academics, and PhD holders who have first-hand experience with the application process.",
    color: "#7c3aed",
  },
  {
    icon: "✍️",
    title: "Application Support",
    desc: "We help craft your Statement of Purpose, research proposal, CV, and cover letters — tailored to each institution.",
    color: "#06b6d4",
  },
  {
    icon: "🆓",
    title: "Free First Consultation",
    desc: "No commitment required. Start with a free one-on-one session with a research specialist and see how we can help.",
    color: "#10b981",
  },
];

const steps = [
  {
    num: "01", icon: "🔍",
    title: "Search & Discover",
    desc: "Browse our curated database of MSc programs, PhD positions, scholarships, accommodation and remote learning across 60+ countries. Filter by subject, country, funding, and level.",
  },
  {
    num: "02", icon: "📝",
    title: "Apply with Expert Help",
    desc: "Our consultants guide your entire application — crafting your statement of purpose, preparing your research proposal, writing your CV, and coaching you for interviews.",
  },
  {
    num: "03", icon: "🎉",
    title: "Get Accepted & Succeed",
    desc: "Receive your offer and start your world-class research journey. We also help with pre-departure preparation, visa guidance, and accommodation.",
  },
];

const testimonials = [
  {
    initials: "FA",
    name: "Fatima Al-Hassan",
    role: "PhD Candidate — University of Heidelberg",
    country: "🇵🇰 Pakistan",
    grad: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    text: "MTNS helped me secure a fully-funded PhD fellowship at a German university. Their guidance on my research proposal was the difference-maker. I had been rejected twice before — with their help I got accepted within 5 months.",
  },
  {
    initials: "AM",
    name: "Arjun Mehta",
    role: "Postdoctoral Researcher — NUS Singapore",
    country: "🇮🇳 India",
    grad: "linear-gradient(135deg, #7c3aed, #9333ea)",
    text: "I found my postdoc position through MTNS. They didn't just send me a list of links — they actually reviewed my CV, helped me tailor my applications, and even prepared me for the interview. Genuinely life-changing.",
  },
  {
    initials: "NR",
    name: "Nadia Rahman",
    role: "MSc Scholar — TU Berlin",
    country: "🇧🇩 Bangladesh",
    grad: "linear-gradient(135deg, #06b6d4, #0284c7)",
    text: "I thought getting the DAAD scholarship was impossible for someone from my background. The team at MTNS broke the whole process into steps and personally reviewed every document. Within 4 months I had my acceptance letter.",
  },
];

const footerAboutLinks = [
  { label: "Why Choose MTNS",       href: "/about" },
  { label: "What We Do",            href: "/consultancy" },
  { label: "Research Counselling",  href: "/consultancy" },
  { label: "Our Team",              href: "/about" },
  { label: "Contact Us",            href: "/contact" },
];

const footerUsefulLinks = [
  { label: "News & Articles",           href: "/blog" },
  { label: "Scholarship Database",      href: "/scholarships" },
  { label: "How to Find Scholarships",  href: "/resources" },
  { label: "Research Writing Tips",     href: "/resources" },
  { label: "Academic Calendar",         href: "/resources" },
];

// ── Type badge colors ─────────────────────────────────────────────────────────

const TYPE_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  PhD:         { bg: "rgba(124,58,237,0.10)",  text: "#7c3aed", border: "rgba(124,58,237,0.25)" },
  MSc:         { bg: "rgba(79,70,229,0.10)",   text: "#4f46e5", border: "rgba(79,70,229,0.25)"  },
  Research:    { bg: "rgba(6,182,212,0.10)",   text: "#0891b2", border: "rgba(6,182,212,0.25)"  },
  Scholarship: { bg: "rgba(245,158,11,0.10)",  text: "#d97706", border: "rgba(245,158,11,0.25)" },
  Remote:      { bg: "rgba(249,115,22,0.10)",  text: "#ea580c", border: "rgba(249,115,22,0.25)" },
};

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionHeader({
  tag, title, subtitle, dark = false,
}: {
  tag?: string; title: string; subtitle?: string; dark?: boolean;
}) {
  return (
    <div className="text-center mb-14">
      {tag && (
        <span className="inline-block text-xs font-black uppercase tracking-widest text-indigo-500 mb-3">
          {tag}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-black mb-4 leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base max-w-2xl mx-auto leading-relaxed ${dark ? "text-white/55" : "text-slate-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function CategoryCard({ icon, title, count, desc, grad, href }: typeof categories[0]) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl text-white block transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/30"
      style={{ background: grad, boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shimmer-overlay rounded-2xl" />
      <div className="relative z-10 p-7">
        <span className="text-5xl mb-5 block">{icon}</span>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-xl font-black leading-tight">{title}</h3>
          <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.22)" }}>
            {count}
          </span>
        </div>
        <p className="text-white/75 text-sm leading-relaxed mb-5">{desc}</p>
        <p className="text-white text-sm font-bold flex items-center gap-1.5">
          Explore <span className="animate-bounce-x">→</span>
        </p>
      </div>
    </Link>
  );
}

function CountryCard({ flag, name, count }: { flag: string; name: string; count: number }) {
  return (
    <Link
      href={`/country/${name.toLowerCase().replace(/\s+/g, "-")}`}
      className="group flex flex-col items-center gap-2.5 p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1 text-white bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.10)] hover:bg-[rgba(99,102,241,0.18)] hover:border-[rgba(99,102,241,0.45)] hover:shadow-xl hover:shadow-indigo-600/10"
    >
      <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{flag}</span>
      <p className="font-bold text-sm text-center leading-tight">{name}</p>
      <span className="text-xs text-white/50 px-2.5 py-0.5 rounded-full bg-[rgba(255,255,255,0.10)]">
        {count} opps
      </span>
    </Link>
  );
}

function OpportunityCard(o: typeof opportunities[0]) {
  const ts = TYPE_STYLES[o.type] ?? TYPE_STYLES.PhD;
  return (
    <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200/80 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Card header image */}
      <div
        className="h-32 flex items-center justify-center relative overflow-hidden"
        style={{ background: o.headerGrad }}
      >
        <span className="text-6xl opacity-30">{o.headerIcon}</span>
        {/* Type badge on image */}
        <span
          className="absolute top-3 left-3 text-xs font-black px-3 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.25)", color: "white", backdropFilter: "blur(4px)" }}
        >
          {o.type}
        </span>
        {o.funded && (
          <span
            className="absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full"
            style={{ background: "rgba(16,185,129,0.25)", color: "#d1fae5", backdropFilter: "blur(4px)" }}
          >
            Funded ✓
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-black text-slate-800 text-base mb-1 leading-snug group-hover:text-indigo-600 transition-colors">
          {o.title}
        </h3>
        <p className="text-sm font-semibold text-slate-500 mb-0.5">{o.institution}</p>
        <p className="text-xs text-slate-400 mb-3">{o.country} · {o.field}</p>
        <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{o.desc}</p>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-400">
            Deadline: <span className="font-bold text-coral">{o.deadline}</span>
          </span>
          <Link
            href="/opportunities"
            className="text-xs font-black text-indigo-600 hover:text-violet-600 transition-colors"
          >
            Apply Now →
          </Link>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ initials, name, role, country, grad, text }: typeof testimonials[0]) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/80 hover:-translate-y-1.5 transition-all duration-300">
      {/* Top accent bar */}
      <div className="h-1.5" style={{ background: grad }} />
      <div className="p-8">
        {/* Stars */}
        <div className="flex gap-1 mb-5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">&ldquo;{text}&rdquo;</p>
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm shrink-0"
            style={{ background: grad }}
          >
            {initials}
          </div>
          <div>
            <p className="font-black text-slate-800 text-sm">{name}</p>
            <p className="text-slate-400 text-xs mt-0.5">{role}</p>
            <p className="text-slate-400 text-xs">{country}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── 2. Browse by Category ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeader
              tag="Explore"
              title="What Are You Looking For?"
              subtitle="From master's degrees to PhD scholarships, research fellowships, accommodation and online courses — everything a student needs in one place."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 80} direction="scale">
                <CategoryCard {...c} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Browse by Country ─────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#0F172A" }}>
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeader
              dark
              tag="Destinations"
              title="Study Anywhere in the World"
              subtitle="Browse thousands of curated opportunities filtered by your dream destination. New countries added every week."
            />
          </ScrollReveal>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {countries.map((c, i) => (
              <ScrollReveal key={c.name} delay={i * 55} direction="scale">
                <CountryCard {...c} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={250}>
            <div className="text-center mt-10">
              <Link
                href="/countries"
                className="inline-flex items-center gap-2 text-sm font-bold px-7 py-3 rounded-full border border-white/20 text-white/70 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all duration-200 hover:scale-[1.03]"
              >
                View All 60+ Countries →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 4. Browse by Subject ─────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeader
              tag="Disciplines"
              title="Find Your Field"
              subtitle="Search opportunities across every major academic discipline. Click any subject to see all available programs and scholarships."
            />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <SubjectCloud subjects={subjects} />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. Latest Opportunities ──────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-indigo-500 block mb-2">Don&apos;t Miss Out</span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900">Latest Opportunities</h2>
                <p className="text-slate-500 mt-2 text-sm max-w-xl">
                  Hand-picked MSc, PhD, research and scholarship openings — updated weekly.
                </p>
              </div>
              <Link href="/opportunities" className="text-sm font-black text-indigo-600 hover:text-violet-600 transition-colors whitespace-nowrap shrink-0">
                View All →
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((o, i) => (
              <ScrollReveal key={o.title} delay={i * 80} direction="up">
                <OpportunityCard {...o} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Stats + Why MTNS ──────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden" style={{ background: "#0F172A" }}>
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none"
          style={{ background: "rgba(99,102,241,0.18)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[80px] pointer-events-none"
          style={{ background: "rgba(124,58,237,0.14)" }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Animated counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100} direction="scale">
                <div className="text-center">
                  <p className="text-5xl font-black gradient-text mb-2">
                    <AnimatedCounter end={s.end} suffix={s.suffix} />
                  </p>
                  <p className="text-white font-black text-base">{s.label}</p>
                  <p className="text-white/40 text-xs mt-0.5">{s.sub}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Feature grid */}
          <ScrollReveal>
            <SectionHeader dark tag="Why Us" title="Why Students Choose MTNS" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100} direction="up">
                <div
                  className="group rounded-2xl p-7 hover:-translate-y-1 transition-all duration-300 bg-[rgba(255,255,255,0.06)] border border-white/10 hover:bg-[rgba(255,255,255,0.12)] hover:border-indigo-400/30"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${f.color}25` }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="text-white font-black text-base mb-2">{f.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. How It Works ──────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeader
              tag="Simple Process"
              title="How It Works"
              subtitle="Getting started with MTNS is easy. Three steps is all it takes to go from browsing to accepted."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative">
            {/* Connecting line on desktop */}
            <div
              className="absolute top-16 hidden lg:block"
              style={{
                left: "calc(16.66% + 40px)",
                right: "calc(16.66% + 40px)",
                height: "2px",
                background: "linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4)",
              }}
            />
            {steps.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 130} direction="up">
                <div className="flex flex-col items-center text-center">
                  {/* Icon circle */}
                  <div
                    className="relative z-10 w-32 h-32 rounded-full flex items-center justify-center text-4xl mb-6 shadow-2xl transition-transform duration-300 hover:scale-110"
                    style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)", boxShadow: "0 20px 48px rgba(99,102,241,0.35)" }}
                  >
                    {s.icon}
                    <div
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full border-2 flex items-center justify-center"
                      style={{ background: "#0F172A", borderColor: "#4f46e5" }}
                    >
                      <span className="text-indigo-400 font-black text-xs">{s.num}</span>
                    </div>
                  </div>
                  <h3 className="text-slate-900 font-black text-xl mb-3">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-sm">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={400}>
            <div className="text-center mt-16">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-white font-black px-9 py-4 rounded-full transition-all duration-200 hover:scale-[1.04] active:scale-95 text-sm shadow-2xl shadow-indigo-600/30"
                style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
              >
                Start Your Journey — It&apos;s Free
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 8. Testimonials ──────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-500 block mb-3">Success Stories</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3">Trusted by Students Worldwide</h2>
              <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed">
                Over 1,200 students have used MTNS to find scholarships, PhD programs and research positions.
                Here&apos;s what some of them have to say.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 100} direction="up">
                <TestimonialCard {...t} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #06b6d4 100%)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[80px] pointer-events-none"
          style={{ background: "rgba(255,255,255,0.10)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-[60px] pointer-events-none"
          style={{ background: "rgba(255,255,255,0.08)" }} />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal direction="scale">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
              Ready to Start Your Research Journey?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Book your free initial consultation with one of our research specialists.
              No commitment, no fees — just expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white font-black px-8 py-4 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-95 text-sm shadow-2xl shadow-black/20"
                style={{ color: "#4f46e5" }}
              >
                Book Free Consultation
              </Link>
              <Link
                href="/scholarships"
                className="text-white font-bold px-8 py-4 rounded-full border-2 border-white/45 hover:bg-white/15 hover:border-white transition-all duration-200 text-sm"
              >
                Browse Opportunities
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer style={{ background: "#0F172A", color: "white" }}>
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* About */}
          <div>
            <div className="mb-5">
              <span className="text-2xl font-black gradient-text">MTNS</span>
              <p className="text-xs text-white/30 font-semibold tracking-[0.22em] uppercase mt-0.5">
                Research Consultancy
              </p>
            </div>
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              Empowering students and early-career researchers to discover opportunities, secure funding, and build world-class academic careers — since 2020.
            </p>
            <ul className="space-y-2.5">
              {footerAboutLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <span className="text-indigo-400 text-xs group-hover:translate-x-0.5 transition-transform">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="font-black text-white mb-1 text-base">Follow Us &amp; Subscribe</h3>
            <p className="text-white/35 text-xs mb-5">Get new opportunities straight to your inbox — weekly digest, no spam.</p>
            <div className="flex gap-2.5 mb-5">
              {[
                { label: "in", title: "LinkedIn" },
                { label: "𝕏", title: "Twitter/X" },
                { label: "f",  title: "Facebook"  },
                { label: "▶", title: "YouTube"   },
              ].map((s) => (
                <button
                  key={s.title}
                  aria-label={s.title}
                  title={s.title}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-black text-white/55 bg-white/8 hover:bg-indigo-600 hover:text-white transition-all duration-200 hover:scale-110"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <NewsletterForm />
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-black text-white mb-5 text-base">Useful Links</h3>
            <ul className="space-y-2.5">
              {footerUsefulLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <span className="text-indigo-400 text-xs group-hover:translate-x-0.5 transition-transform">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
            <span>© {new Date().getFullYear()} MTNS Research Consultancy. All rights reserved.</span>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-white/50 transition-colors">Privacy Policy</Link>
              <Link href="/terms"   className="hover:text-white/50 transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
