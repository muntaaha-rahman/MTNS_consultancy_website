"use client";

import { useState, useEffect, FormEvent } from "react";
import { getCourses, getUniversities, adminCreateCourse, adminUpdateCourse, adminDeleteCourse, Course, University } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const LEVELS = ["undergraduate", "postgraduate", "phd", "foundation", "diploma"];
const EMPTY = { university_id: "", title: "", level: "postgraduate", subject: "", duration_months: "", tuition_fee: "", currency: "GBP", intake_month: "", ielts_min: "", description: "", requirements: "", application_url: "" };

export default function AdminCourses() {
  const token = getAccessToken() ?? "";
  const [items, setItems]             = useState<Course[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modal, setModal]             = useState<{ open: boolean; mode: "create" | "edit"; item?: Course }>({ open: false, mode: "create" });
  const [form, setForm]               = useState(EMPTY);
  const [saving, setSaving]           = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [c, u] = await Promise.all([getCourses({ size: 200 }), getUniversities({ size: 200 })]);
      setItems(c.items); setUniversities(u.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: Course) {
    setForm({
      university_id: (item as Course & { university_id?: string }).university_id ?? universities.find(u => u.name === item.university?.name)?.id ?? "",
      title: item.title, level: item.level, subject: item.subject ?? "",
      duration_months: item.duration_months?.toString() ?? "", tuition_fee: item.tuition_fee?.toString() ?? "",
      currency: item.currency, intake_month: item.intake_month ?? "", ielts_min: item.ielts_min?.toString() ?? "",
      description: item.description ?? "", requirements: (item as Course & { requirements?: string }).requirements ?? "", application_url: item.application_url ?? "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        university_id: form.university_id, title: form.title, level: form.level,
        subject: form.subject || undefined, duration_months: form.duration_months ? Number(form.duration_months) : null,
        tuition_fee: form.tuition_fee ? Number(form.tuition_fee) : null, currency: form.currency,
        intake_month: form.intake_month || undefined, ielts_min: form.ielts_min ? Number(form.ielts_min) : null,
        description: form.description || undefined, requirements: form.requirements || undefined,
        application_url: form.application_url || undefined,
      };
      if (modal.mode === "create") await adminCreateCourse(token, payload);
      else await adminUpdateCourse(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this course?")) return;
    try { await adminDeleteCourse(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const levelBadge: Record<string, string> = { undergraduate: "#06b6d4", postgraduate: "#4f46e5", phd: "#7c3aed", foundation: "#f59e0b", diploma: "#10b981" };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">🎓 Courses</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add Course
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Title", "Level", "University", "Fee", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white capitalize"
                      style={{ background: `${levelBadge[item.level] ?? "#6b7280"}25`, color: levelBadge[item.level] ?? "#9ca3af" }}>
                      {item.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/60 max-w-[180px] truncate">{item.university?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white/60">{item.tuition_fee ? `${item.currency} ${Number(item.tuition_fee).toLocaleString()}` : "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${item.is_active ? "text-emerald-400" : "text-red-400"}`}
                      style={{ background: item.is_active ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)" }}>
                      {item.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(item)} className="px-3 py-1 rounded-lg text-xs font-bold text-indigo-400 hover:text-white transition-all" style={{ background: "rgba(99,102,241,0.15)" }}>Edit</button>
                      <button onClick={() => handleDelete(item.id)} className="px-3 py-1 rounded-lg text-xs font-bold text-red-400 hover:text-white transition-all" style={{ background: "rgba(239,68,68,0.12)" }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal.open && (
        <Modal title={modal.mode === "create" ? "Add Course" : "Edit Course"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="University" required>
                <Select value={form.university_id} onChange={set("university_id")} required>
                  <option value="">Select university…</option>
                  {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </Select>
              </Field>
              <Field label="Level" required>
                <Select value={form.level} onChange={set("level")} required>
                  {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </Select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Course Title" required><Input value={form.title} onChange={set("title")} placeholder="MSc Data Science" required /></Field>
              <Field label="Subject"><Input value={form.subject} onChange={set("subject")} placeholder="Computer Science" /></Field>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Duration (months)"><Input type="number" value={form.duration_months} onChange={set("duration_months")} placeholder="12" /></Field>
              <Field label="Tuition Fee"><Input type="number" value={form.tuition_fee} onChange={set("tuition_fee")} placeholder="25000" /></Field>
              <Field label="Currency"><Input value={form.currency} onChange={set("currency")} placeholder="GBP" maxLength={3} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Intake Month"><Input value={form.intake_month} onChange={set("intake_month")} placeholder="September" /></Field>
              <Field label="Min IELTS"><Input type="number" step="0.5" value={form.ielts_min} onChange={set("ielts_min")} placeholder="6.5" /></Field>
            </div>
            <Field label="Application URL"><Input value={form.application_url} onChange={set("application_url")} placeholder="https://..." /></Field>
            <Field label="Description"><Textarea value={form.description} onChange={set("description")} /></Field>
            <Field label="Requirements"><Textarea value={form.requirements} onChange={set("requirements")} /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
