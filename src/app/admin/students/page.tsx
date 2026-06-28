"use client";

import { useState, useEffect } from "react";
import { getStudents, Student } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";

export default function AdminStudents() {
  const token = getAccessToken() ?? "";
  const [items, setItems]   = useState<Student[]>([]);
  const [total, setTotal]   = useState(0);
  const [page, setPage]     = useState(1);
  const [loading, setLoading] = useState(true);

  const SIZE = 20;

  useEffect(() => { fetchPage(page); }, [page]);

  async function fetchPage(p: number) {
    setLoading(true);
    try {
      const d = await getStudents(token, { page: p, size: SIZE });
      setItems(d.items); setTotal(d.total);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  const pages = Math.ceil(total / SIZE);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-white font-black text-3xl mb-1">👥 Students</h1>
        <p className="text-white/40 text-sm">{total} registered students (read-only)</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <>
          <div className="rounded-2xl overflow-hidden mb-6" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
            <table className="w-full text-sm">
              <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <tr>{["Name", "Email", "Nationality", "IELTS", "GPA", "Joined", "Status"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-12 text-center text-white/30">No students yet</td></tr>
                ) : items.map((item, i) => (
                  <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td className="px-4 py-3 text-white font-semibold">{item.user.first_name} {item.user.last_name}</td>
                    <td className="px-4 py-3 text-white/60 text-xs">{item.user.email}</td>
                    <td className="px-4 py-3 text-white/60">{item.nationality?.name ?? "—"}</td>
                    <td className="px-4 py-3 text-white/60">{item.ielts_score?.toString() ?? "—"}</td>
                    <td className="px-4 py-3 text-white/60">{item.gpa?.toString() ?? "—"}</td>
                    <td className="px-4 py-3 text-white/50 text-xs">{new Date(item.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${item.is_active ? "text-emerald-400" : "text-red-400"}`}
                        style={{ background: item.is_active ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)" }}>
                        {item.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl text-sm font-bold text-white/60 hover:text-white disabled:opacity-30 transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                ← Prev
              </button>
              <span className="text-white/40 text-sm px-3">{page} / {pages}</span>
              <button
                onClick={() => setPage(p => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="px-4 py-2 rounded-xl text-sm font-bold text-white/60 hover:text-white disabled:opacity-30 transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
