import Link from "next/link";
import {
  getCourses,
  getScholarships,
  getResearch,
  getInternships,
  Course,
  Scholarship,
  ResearchOpportunity,
  InternshipProgram,
} from "@/lib/api";

// ── Helpers ───────────────────────────────────────────────────────────────────

function countryCodeToEmoji(code: string): string {
  try {
    return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));
  } catch {
    return "";
  }
}

function formatDeadline(deadline: string | null): string {
  if (!deadline) return "Open";
  try {
    return new Date(deadline).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return deadline;
  }
}

function levelLabel(level: Course["level"]): string {
  const map: Record<Course["level"], string> = {
    undergraduate: "UG",
    postgraduate: "MSc",
    phd: "PhD",
    foundation: "Foundation",
    diploma: "Diploma",
  };
  return map[level] ?? level;
}

// ── Card sub-components ───────────────────────────────────────────────────────

function TypeBadge({
  label,
  color,
}: {
  label: string;
  color: { bg: string; text: string; border: string };
}) {
  return (
    <span
      className="inline-block text-xs font-black px-2.5 py-1 rounded-full"
      style={{ background: color.bg, color: color.text, border: `1px solid ${color.border}` }}
    >
      {label}
    </span>
  );
}

const BADGE_COLORS = {
  courses:      { bg: "rgba(79,70,229,0.10)",   text: "#4f46e5", border: "rgba(79,70,229,0.25)"  },
  scholarships: { bg: "rgba(16,185,129,0.10)",  text: "#059669", border: "rgba(16,185,129,0.25)" },
  research:     { bg: "rgba(124,58,237,0.10)",  text: "#7c3aed", border: "rgba(124,58,237,0.25)" },
  internships:  { bg: "rgba(249,115,22,0.10)",  text: "#ea580c", border: "rgba(249,115,22,0.25)" },
};

const HEADER_GRADS = {
  courses:      "linear-gradient(135deg, #4f46e5, #7c3aed)",
  scholarships: "linear-gradient(135deg, #10b981, #059669)",
  research:     "linear-gradient(135deg, #7c3aed, #9333ea)",
  internships:  "linear-gradient(135deg, #f97316, #f43f5e)",
};

function CardShell({
  kind,
  title,
  institution,
  locationFlag,
  locationName,
  deadline,
  applyUrl,
  badge,
  meta,
}: {
  kind: keyof typeof BADGE_COLORS;
  title: string;
  institution: string;
  locationFlag: string;
  locationName: string;
  deadline: string | null;
  applyUrl: string | null;
  badge: string;
  meta: React.ReactNode;
}) {
  return (
    <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200/80 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Header gradient bar */}
      <div
        className="h-24 flex items-center justify-center relative overflow-hidden shrink-0"
        style={{ background: HEADER_GRADS[kind] }}
      >
        <TypeBadge
          label={badge}
          color={{ bg: "rgba(255,255,255,0.25)", text: "white", border: "rgba(255,255,255,0)" }}
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Type badge */}
        <div className="mb-3">
          <TypeBadge label={badge} color={BADGE_COLORS[kind]} />
        </div>

        {/* Title */}
        <h3 className="font-black text-slate-800 text-base mb-1 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Institution */}
        <p className="text-sm font-semibold text-slate-500 mb-0.5 truncate">{institution}</p>

        {/* Location */}
        <p className="text-xs text-slate-400 mb-3">
          {locationFlag} {locationName}
        </p>

        {/* Meta info */}
        <div className="text-xs text-slate-500 mb-4 flex-1 space-y-1">{meta}</div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-400">
            {deadline === "Open"
              ? <span className="font-bold text-emerald-600">Open</span>
              : <>Deadline: <span className="font-bold text-rose-500">{deadline}</span></>
            }
          </span>
          <a
            href={applyUrl ?? "#"}
            target={applyUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="text-xs font-black text-indigo-600 hover:text-violet-600 transition-colors"
          >
            Apply Now →
          </a>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ item }: { item: Course }) {
  const flag = countryCodeToEmoji(item.university.country.code);
  return (
    <CardShell
      kind="courses"
      title={item.title}
      institution={item.university.name}
      locationFlag={flag}
      locationName={`${item.university.city}, ${item.university.country.name}`}
      deadline={formatDeadline(item.intake_month ?? null)}
      applyUrl={item.application_url}
      badge="Course"
      meta={
        <>
          <span className="inline-block bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold">
            {levelLabel(item.level)}
          </span>
          {item.tuition_fee != null && (
            <p>
              Tuition: <span className="font-semibold">{item.currency} {item.tuition_fee.toLocaleString()}</span>
            </p>
          )}
          {item.subject && <p>Subject: {item.subject}</p>}
        </>
      }
    />
  );
}

function ScholarshipCard({ item }: { item: Scholarship }) {
  const uni = item.university;
  const flag = uni ? countryCodeToEmoji(uni.country.code) : "";
  return (
    <CardShell
      kind="scholarships"
      title={item.name}
      institution={uni?.name ?? item.provider ?? "Various"}
      locationFlag={flag}
      locationName={uni ? `${uni.city}, ${uni.country.name}` : "International"}
      deadline={formatDeadline(item.deadline)}
      applyUrl={item.application_url}
      badge="Scholarship"
      meta={
        <>
          {item.amount != null
            ? <p>Amount: <span className="font-semibold">{item.currency} {item.amount.toLocaleString()}</span></p>
            : <p>Amount: <span className="font-semibold">Varies</span></p>
          }
          {item.scholarship_type && (
            <p>Type: <span className="capitalize">{item.scholarship_type.replace("_", " ")}</span></p>
          )}
        </>
      }
    />
  );
}

function ResearchCard({ item }: { item: ResearchOpportunity }) {
  const flag = countryCodeToEmoji(item.university.country.code);
  return (
    <CardShell
      kind="research"
      title={item.title}
      institution={item.university.name}
      locationFlag={flag}
      locationName={`${item.university.city}, ${item.university.country.name}`}
      deadline={formatDeadline(item.deadline)}
      applyUrl={null}
      badge="Research"
      meta={
        <>
          <span
            className={`inline-block px-2 py-0.5 rounded font-bold text-xs ${
              item.funding_available
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {item.funding_available ? "Funded" : "Self-funded"}
          </span>
          {item.professor_name && <p>PI: {item.professor_name}</p>}
          {item.funding_available && item.funding_amount != null && (
            <p>Funding: <span className="font-semibold">{item.funding_currency} {item.funding_amount.toLocaleString()}</span></p>
          )}
        </>
      }
    />
  );
}

function InternshipCard({ item }: { item: InternshipProgram }) {
  const flag = countryCodeToEmoji(item.country.code);
  return (
    <CardShell
      kind="internships"
      title={item.title}
      institution={item.company_name}
      locationFlag={flag}
      locationName={item.country.name}
      deadline={formatDeadline(item.deadline)}
      applyUrl={item.application_url}
      badge="Internship"
      meta={
        <>
          {item.stipend != null && (
            <p>Stipend: <span className="font-semibold">{item.currency} {item.stipend.toLocaleString()}</span></p>
          )}
          {item.duration_months != null && (
            <p>Duration: {item.duration_months} month{item.duration_months !== 1 ? "s" : ""}</p>
          )}
        </>
      }
    />
  );
}

// ── Filter bar types ──────────────────────────────────────────────────────────

const FILTER_TYPES = [
  { label: "All",           value: ""            },
  { label: "Courses",       value: "courses"     },
  { label: "Scholarships",  value: "scholarships"},
  { label: "Research",      value: "research"    },
  { label: "Internships",   value: "internships" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; country?: string; subject?: string; search?: string }>;
}) {
  const sp = await searchParams;
  const activeType = sp.type ?? "";
  const searchQuery = sp.search ?? "";
  const subject = sp.subject ?? "";

  // Fetch data based on active type filter
  let courses: Course[] = [];
  let scholarships: Scholarship[] = [];
  let research: ResearchOpportunity[] = [];
  let internships: InternshipProgram[] = [];

  const fetchCourses = () =>
    getCourses({ search: searchQuery || undefined, subject: subject || undefined, size: 30 })
      .then((d) => { courses = d.items; })
      .catch(() => {});

  const fetchScholarships = () =>
    getScholarships({ search: searchQuery || undefined, size: 30 })
      .then((d) => { scholarships = d.items; })
      .catch(() => {});

  const fetchResearch = () =>
    getResearch({ size: 30 })
      .then((d) => { research = d.items; })
      .catch(() => {});

  const fetchInternships = () =>
    getInternships({ search: searchQuery || undefined, size: 30 })
      .then((d) => { internships = d.items; })
      .catch(() => {});

  if (activeType === "courses") {
    await fetchCourses();
  } else if (activeType === "scholarships") {
    await fetchScholarships();
  } else if (activeType === "research") {
    await fetchResearch();
  } else if (activeType === "internships") {
    await fetchInternships();
  } else {
    await Promise.all([
      fetchCourses(),
      fetchScholarships(),
      fetchResearch(),
      fetchInternships(),
    ]);
  }

  const totalCount = courses.length + scholarships.length + research.length + internships.length;

  return (
    <div style={{ background: "#0F172A", minHeight: "100vh" }}>

      {/* Page header */}
      <div
        className="pt-24 pb-12 px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0F172A 0%, #1e1b4b 50%, #0F172A 100%)" }}
      >
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none"
          style={{ background: "rgba(99,102,241,0.18)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[80px] pointer-events-none"
          style={{ background: "rgba(124,58,237,0.14)" }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-indigo-400 mb-3">
            Explore
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            All Opportunities
          </h1>
          <p className="text-white/55 text-base max-w-xl mx-auto">
            Browse courses, scholarships, research positions and internships from top institutions worldwide.
          </p>
        </div>
      </div>

      {/* Sticky filter + search bar */}
      <div
        className="sticky top-16 z-40 py-4 px-6 shadow-lg"
        style={{
          background: "rgba(15,23,42,0.96)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          {/* Type filter buttons */}
          <div className="flex gap-1.5 flex-wrap">
            {FILTER_TYPES.map((ft) => {
              const isActive = activeType === ft.value;
              const href =
                ft.value
                  ? `/opportunities?type=${ft.value}${searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : ""}`
                  : `/opportunities${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ""}`;
              return (
                <Link
                  key={ft.value}
                  href={href}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/40"
                      : "text-white/55 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {ft.label}
                </Link>
              );
            })}
          </div>

          {/* Search form */}
          <form method="GET" action="/opportunities" className="flex gap-2 shrink-0">
            {activeType && (
              <input type="hidden" name="type" value={activeType} />
            )}
            <input
              name="search"
              defaultValue={searchQuery}
              placeholder="Search opportunities..."
              className="rounded-xl px-4 py-2 text-sm text-white placeholder-white/40 focus:outline-none w-56"
              style={{
                background: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white transition-all duration-200 hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Result count */}
        <p className="text-white/40 text-sm mb-8">
          {totalCount > 0
            ? `Showing ${totalCount} opportunit${totalCount === 1 ? "y" : "ies"}`
            : ""}
        </p>

        {totalCount === 0 ? (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-white/60 text-lg font-semibold">No opportunities found.</p>
            <p className="text-white/35 text-sm mt-2">Try adjusting your filters or search terms.</p>
            <Link
              href="/opportunities"
              className="inline-block mt-6 px-6 py-2.5 rounded-full text-sm font-bold text-white transition-all hover:scale-[1.03]"
              style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
            >
              Clear Filters
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Courses */}
            {courses.length > 0 && (
              <section>
                {!activeType && (
                  <h2 className="text-white font-black text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-indigo-500 inline-block" />
                    Courses
                    <span className="text-white/30 text-sm font-normal">({courses.length})</span>
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((item) => (
                    <CourseCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* Scholarships */}
            {scholarships.length > 0 && (
              <section>
                {!activeType && (
                  <h2 className="text-white font-black text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-emerald-500 inline-block" />
                    Scholarships
                    <span className="text-white/30 text-sm font-normal">({scholarships.length})</span>
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {scholarships.map((item) => (
                    <ScholarshipCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* Research */}
            {research.length > 0 && (
              <section>
                {!activeType && (
                  <h2 className="text-white font-black text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-violet-500 inline-block" />
                    Research Opportunities
                    <span className="text-white/30 text-sm font-normal">({research.length})</span>
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {research.map((item) => (
                    <ResearchCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* Internships */}
            {internships.length > 0 && (
              <section>
                {!activeType && (
                  <h2 className="text-white font-black text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-orange-500 inline-block" />
                    Internships
                    <span className="text-white/30 text-sm font-normal">({internships.length})</span>
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {internships.map((item) => (
                    <InternshipCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
