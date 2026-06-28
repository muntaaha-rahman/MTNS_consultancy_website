"use client";

import { useState, useEffect, FormEvent } from "react";
import { getProfessors, getUniversities, adminCreateProfessor, adminUpdateProfessor, adminDeleteProfessor, Professor, University } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const EMPTY = { university_id: "", name: "", department: "", email: "", research_areas: "", bio: "", profile_url: "", google_scholar_url: "" };

export default function AdminProfessors() {
  const token = getAccessToken() ?? "";
  const [items, setItems]             = useState<Professor[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modal, setModal]             = useState<{ open: boolean; mode: "create" | "edit"; item?: Professor }>({ open: false, mode: "create" });
  const [form, setForm]               = useState(EMPTY);
  const [saving, setSaving]           = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [p, u] = await Promise.all([getProfessors({ size: 200 }), getUniversities({ size: 200 })]);
      setItems(p.items); setUniversities(u.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: Professor) {
    setForm({
      university_id: universities.find(u => u.name === item.university?.name)?.id ?? "",
      name: item.name, department: item.department ?? "", email: item.email ?? "",
      research_areas: (item.research_areas ?? []).join(", "),
      bio: item.bio ?? "", profile_url: item.profile_url ?? "", google_scholar_url: "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        university_id: form.university_id, name: form.name,
        department: form.department || undefined, email: form.email || undefined,
        research_areas: form.research_areas ? form.research_areas.split(",").map(s => s.trim()).filter(Boolean) : undefined,
        bio: form.bio || undefined, profile_url: form.profile_url || undefined,
        google_scholar_url: form.google_scholar_url || undefined,
      };
      if (modal.mode === "create") await adminCreateProfessor(token, payload);
      else await adminUpdateProfessor(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this professor?")) return;
    try { await adminDeleteProfessor(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">👨‍🏫 Professors</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add Professor
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Name", "Department", "University", "Email", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold">{item.name}</td>
                  <td className="px-4 py-3 text-white/60">{item.department ?? "—"}</td>
                  <td className="px-4 py-3 text-white/60 max-w-[180px] truncate">{item.university?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white/50 text-xs">{item.email ?? "—"}</td>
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
        <Modal title={modal.mode === "create" ? "Add Professor" : "Edit Professor"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full Name" required><Input value={form.name} onChange={set("name")} placeholder="Prof. John Smith" required /></Field>
              <Field label="University" required>
                <Select value={form.university_id} onChange={set("university_id")} required>
                  <option value="">Select university…</option>
                  {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </Select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Department"><Input value={form.department} onChange={set("department")} placeholder="Computer Science" /></Field>
              <Field label="Email"><Input type="email" value={form.email} onChange={set("email")} placeholder="j.smith@uni.ac.uk" /></Field>
            </div>
            <Field label="Research Areas (comma-separated)">
              <Input value={form.research_areas} onChange={set("research_areas")} placeholder="Machine Learning, NLP, Computer Vision" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Profile URL"><Input value={form.profile_url} onChange={set("profile_url")} placeholder="https://..." /></Field>
              <Field label="Google Scholar URL"><Input value={form.google_scholar_url} onChange={set("google_scholar_url")} placeholder="https://scholar.google.com/..." /></Field>
            </div>
            <Field label="Bio"><Textarea value={form.bio} onChange={set("bio")} placeholder="Brief biography…" /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
