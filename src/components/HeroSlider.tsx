"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const slides = [
  {
    tag: "Welcome to MTNS",
    headline: "Unlock Your Research Potential",
    sub: "We connect ambitious students with scholarships, fellowships, and research opportunities at top institutions worldwide.",
    cta: "Explore Opportunities",
    ctaHref: "/scholarships",
    secondary: "Free Consultation",
    secondaryHref: "/contact",
  },
  {
    tag: "Expert Guidance",
    headline: "Expert Research Consultancy",
    sub: "From research proposal writing to publication — our specialists guide you every step of the way.",
    cta: "Our Services",
    ctaHref: "/consultancy",
    secondary: "Meet Our Team",
    secondaryHref: "/about",
  },
  {
    tag: "Career Opportunities",
    headline: "Launch Your Research Career",
    sub: "Discover internships, PhD positions, and postdoc roles at leading universities and research institutes globally.",
    cta: "Browse Research Jobs",
    ctaHref: "/jobs",
    secondary: "View Conferences",
    secondaryHref: "/conferences",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setAnimKey((k) => k + 1);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => {
    setCurrent(i);
    setAnimKey((k) => k + 1);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden min-h-[560px] flex items-center"
      style={{ background: "linear-gradient(135deg, #1e0b12 0%, #933B5B 55%, #3d1625 100%)" }}>

      {/* Decorative blobs */}
      <div className="absolute top-[-60px] right-[-80px] w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-60px] w-[500px] h-[500px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/3 pointer-events-none" />

      {/* Live viewer badge */}
      <div className="absolute top-5 right-16 hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
        247 students browsing now
      </div>

      {/* Slide content */}
      <div className="max-w-7xl mx-auto px-6 w-full py-24 text-center relative z-10">
        <div key={animKey} className="animate-fade-slide">
          <span className="inline-block bg-white/15 text-brook text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            {slide.tag}
          </span>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl mx-auto">
            {slide.headline}
          </h1>
          <p className="text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            {slide.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={slide.ctaHref}
              className="bg-white text-amaranth font-bold px-8 py-3 rounded-full hover:bg-chalk transition-colors text-sm"
            >
              {slide.cta}
            </Link>
            <Link
              href={slide.secondaryHref}
              className="border border-white/60 text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              {slide.secondary}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrow buttons */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl flex items-center justify-center transition-colors border border-white/20"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl flex items-center justify-center transition-colors border border-white/20"
      >
        ›
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-white w-8" : "bg-white/40 w-2"}`}
          />
        ))}
      </div>
    </section>
  );
}
