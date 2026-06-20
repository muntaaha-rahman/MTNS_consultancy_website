"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Scholarships & Fellowships", href: "/scholarships" },
  { label: "Consultancy", href: "/consultancy" },
  { label: "Research Jobs & Internships", href: "/jobs" },
  { label: "Conferences", href: "/conferences" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-chalk">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-2xl font-black text-amaranth tracking-tight">MTNS</span>
            <span className="text-[10px] font-semibold text-olive tracking-[0.2em] uppercase">Research Consultancy</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-5">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-gray-600 hover:text-amaranth transition-colors font-medium whitespace-nowrap"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center bg-amaranth text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-thulian transition-colors"
            >
              Get Started
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="xl:hidden p-2 text-gray-500 hover:text-amaranth"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="xl:hidden border-t border-chalk py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-2 py-2 text-sm text-gray-700 hover:text-amaranth font-medium rounded-md hover:bg-chalk-50 transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-amaranth text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-thulian transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
