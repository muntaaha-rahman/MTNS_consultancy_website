import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import NewsletterForm from "@/components/NewsletterForm";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 3.741-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
      </svg>
    ),
    value: "500+",
    label: "Research Opportunities",
    sub: "scholarships & fellowships listed",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
    value: "1,200+",
    label: "Students Guided",
    sub: "in the last 3 years",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
      </svg>
    ),
    value: "80+",
    label: "Partner Universities",
    sub: "prestigious global institutions",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
    value: "FREE",
    label: "Initial Consultation",
    sub: "for students & early researchers",
  },
];

const opportunities = [
  {
    type: "Fellowship",
    typeColor: "bg-amaranth text-white",
    title: "Oxford Research Fellowship",
    institution: "University of Oxford",
    country: "🇬🇧 United Kingdom",
    field: "Social Sciences",
    deadline: "15 Aug 2026",
  },
  {
    type: "Scholarship",
    typeColor: "bg-brook text-white",
    title: "DAAD Research Scholarship",
    institution: "DAAD Germany",
    country: "🇩🇪 Germany",
    field: "STEM & Engineering",
    deadline: "20 Sep 2026",
  },
  {
    type: "Internship",
    typeColor: "bg-thulian text-white",
    title: "NUS Research Internship",
    institution: "National University of Singapore",
    country: "🇸🇬 Singapore",
    field: "Data Science & AI",
    deadline: "30 Jul 2026",
  },
  {
    type: "Fellowship",
    typeColor: "bg-olive text-white",
    title: "Marie Curie Postdoctoral Fellowship",
    institution: "European Commission",
    country: "🇪🇺 European Union",
    field: "Life Sciences",
    deadline: "12 Oct 2026",
  },
];

const scholarships = [
  {
    type: "PhD Grant",
    typeColor: "bg-amaranth text-white",
    title: "Qatar Foundation Research Grant",
    institution: "Qatar Foundation",
    country: "🇶🇦 Qatar",
    field: "Science & Technology",
    deadline: "01 Jul 2026",
  },
  {
    type: "Fellowship",
    typeColor: "bg-brook text-white",
    title: "KAUST PhD Fellowship",
    institution: "King Abdullah University",
    country: "🇸🇦 Saudi Arabia",
    field: "Engineering & Computing",
    deadline: "15 Dec 2026",
  },
  {
    type: "Scholarship",
    typeColor: "bg-thulian text-white",
    title: "NYU Abu Dhabi Scholarship",
    institution: "NYU Abu Dhabi",
    country: "🇦🇪 UAE",
    field: "Liberal Arts & Sciences",
    deadline: "30 Aug 2026",
  },
  {
    type: "Research Grant",
    typeColor: "bg-olive text-white",
    title: "AUB Research Scholarship",
    institution: "American University of Beirut",
    country: "🇱🇧 Lebanon",
    field: "Social Sciences",
    deadline: "10 Sep 2026",
  },
];

const reviews = [
  {
    name: "Fatima Al-Hassan",
    role: "PhD Candidate",
    country: "🇵🇰 Pakistan",
    text: "MTNS helped me secure my PhD fellowship at a German university. Their guidance on my research proposal was invaluable — I wouldn't have succeeded without them.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Research Fellow",
    country: "🇮🇳 India",
    text: "I found my postdoc position through MTNS. They connected me with opportunities I didn't even know existed. The free consultation session was what convinced me to trust them.",
    rating: 5,
  },
  {
    name: "Nadia Rahman",
    role: "MSc Scholar",
    country: "🇧🇩 Bangladesh",
    text: "The DAAD scholarship process seemed impossible until MTNS broke it down step by step. Within 4 months I had my acceptance letter. Highly recommend to every student.",
    rating: 5,
  },
];

const footerAbout = [
  { label: "Why Choose MTNS", href: "/about" },
  { label: "What We Do", href: "/consultancy" },
  { label: "Research Counselling", href: "/consultancy" },
  { label: "Our Team", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const footerLinks = [
  { label: "News & Articles", href: "/blog" },
  { label: "Scholarship Database", href: "/scholarships" },
  { label: "How to Find Scholarships", href: "/resources" },
  { label: "Research Writing Tips", href: "/resources" },
  { label: "Academic Calendar", href: "/resources" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function OpportunityCard({
  type, typeColor, title, institution, country, field, deadline,
}: (typeof opportunities)[0]) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-chalk hover:shadow-md transition-shadow flex flex-col overflow-hidden group">
      <div className="h-36 bg-gradient-to-br from-chalk to-[#e8ddd0] flex items-center justify-center">
        <svg className="w-12 h-12 text-olive/40" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
        </svg>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className={`self-start text-xs font-bold px-3 py-1 rounded-full mb-3 ${typeColor}`}>{type}</span>
        <h3 className="font-bold text-gray-800 text-base mb-1 leading-snug group-hover:text-amaranth transition-colors">{title}</h3>
        <p className="text-sm text-gray-500 mb-1">{institution}</p>
        <p className="text-xs text-gray-400 mb-3">{country} &middot; {field}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs text-olive font-medium">Deadline: {deadline}</span>
          <Link href="/scholarships" className="text-xs text-amaranth font-semibold hover:underline">Learn More →</Link>
        </div>
      </div>
    </div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSlider />

      {/* Stats */}
      <section className="bg-white py-12 border-b border-chalk">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center p-6 rounded-2xl bg-chalk-50 hover:bg-chalk transition-colors">
              <span className="text-amaranth mb-3">{s.icon}</span>
              <span className="text-3xl font-black text-amaranth">{s.value}</span>
              <span className="text-sm font-bold text-gray-700 mt-1">{s.label}</span>
              <span className="text-xs text-gray-400 mt-0.5">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Opportunities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-amaranth tracking-widest uppercase mb-1">Don&apos;t Miss Out</p>
              <h2 className="text-3xl font-bold text-gray-900">Latest Opportunities</h2>
            </div>
            <Link href="/scholarships" className="text-sm font-semibold text-amaranth hover:text-thulian hidden sm:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {opportunities.map((o) => <OpportunityCard key={o.title} {...o} />)}
          </div>
        </div>
      </section>

      {/* Middle East Scholarships */}
      <section className="py-16 bg-chalk-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-amaranth tracking-widest uppercase mb-1">Regional Spotlight</p>
              <h2 className="text-3xl font-bold text-gray-900">Middle East Scholarships</h2>
            </div>
            <Link href="/scholarships" className="text-sm font-semibold text-amaranth hover:text-thulian hidden sm:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {scholarships.map((s) => <OpportunityCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #1e0b12 0%, #933B5B 60%, #4A1830 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-brook text-xs font-bold tracking-widest uppercase mb-2">Success Stories</p>
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-3">Trusted by Students Worldwide</h2>
          <p className="text-white/60 mb-12 text-sm">Real stories from students we&apos;ve helped succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.name} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-left">
                <StarRating count={r.rating} />
                <p className="text-white/80 text-sm mt-4 mb-5 leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
                <div>
                  <p className="text-white font-bold text-sm">{r.name}</p>
                  <p className="text-brook text-xs mt-0.5">{r.role} &middot; {r.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-chalk py-14">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Ready to Start Your Research Journey?</h2>
          <p className="text-gray-500 mb-8 text-sm">Book your free initial consultation with one of our research specialists today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-amaranth text-white font-bold px-8 py-3 rounded-full hover:bg-thulian transition-colors text-sm">
              Book Free Consultation
            </Link>
            <Link href="/scholarships" className="border-2 border-amaranth text-amaranth font-bold px-8 py-3 rounded-full hover:bg-amaranth hover:text-white transition-colors text-sm">
              Browse Opportunities
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-14 pb-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* About */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-black text-amaranth">MTNS</span>
              <p className="text-[10px] text-olive font-semibold tracking-widest uppercase mt-0.5">Research Consultancy</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Empowering students and early-career researchers to discover opportunities, secure funding, and build world-class research careers.
            </p>
            <ul className="space-y-2">
              {footerAbout.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-400 hover:text-brook text-sm transition-colors flex items-center gap-1">
                    <span className="text-amaranth text-xs">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="font-bold text-white mb-1">Follow Us &amp; Subscribe</h3>
            <p className="text-gray-400 text-xs mb-4">Get new opportunities delivered to your inbox.</p>
            {/* Social icons */}
            <div className="flex gap-3 mb-5">
              {["LinkedIn", "Twitter / X", "Facebook", "YouTube"].map((s) => (
                <button key={s} aria-label={s} className="w-9 h-9 rounded-lg bg-white/10 hover:bg-amaranth transition-colors flex items-center justify-center text-xs font-bold text-gray-300">
                  {s[0]}
                </button>
              ))}
            </div>
            <NewsletterForm />
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Useful Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-400 hover:text-brook text-sm transition-colors flex items-center gap-1">
                    <span className="text-amaranth text-xs">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} MTNS Research Consultancy. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Use</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
