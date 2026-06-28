"use client";

interface Subject { label: string; count: number; bg: string }

export default function SubjectCloud({ subjects }: { subjects: Subject[] }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {subjects.map((s) => (
        <button
          key={s.label}
          className="border rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 hover:scale-105 hover:shadow-lg hover:text-white"
          style={{ background: `${s.bg}18`, color: s.bg, borderColor: `${s.bg}38` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = s.bg;
            (e.currentTarget as HTMLElement).style.color = "#fff";
            (e.currentTarget as HTMLElement).style.borderColor = s.bg;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${s.bg}18`;
            (e.currentTarget as HTMLElement).style.color = s.bg;
            (e.currentTarget as HTMLElement).style.borderColor = `${s.bg}38`;
          }}
        >
          {s.label}
          <span className="opacity-50 text-xs ml-1.5">({s.count})</span>
        </button>
      ))}
    </div>
  );
}
