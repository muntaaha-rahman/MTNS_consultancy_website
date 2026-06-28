"use client";

import { useState, useEffect, FormEvent } from "react";
import { getResearch, getUniversities, getProfessors, adminCreateResearch, adminUpdateResearch, adminDeleteResearch, ResearchOpportunity, University, Professor } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const EMPTY = { university_id: "", professor_id: "", title: "", description: "", requirements: "", funding_available: "false", funding_amount: "", funding_currency: "USD", deadline: "" };

export default function AdminResearch() {
  const token = getAccessToken() ?? "";
  const [items, setItems]             = useState<ResearchOpportunity[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [professors, setProfessors]   = useState<Professor[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modal, setModal]             = useState<{ open: boolean; mode: "create" | "edit"; item?: ResearchOpportunity }>({ open: false, mode: "create" });
  const [form, setForm]               = useState(EMPTY);
  const [saving, setSaving]           = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [r, u, p] = await Promise.all([getResearch({ size: 200 }), getUniversities({ size: 200 }), getProfessors({ size: 200 })]);
      setItems(r.items); setUniversities(u.items); setProfessors(p.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: ResearchOpportunity) {
    setForm({
      university_id: universities.find(u => u.name === item.university?.name)?.id ?? "",
      professor_id: professors.find(p => p.name === item.professor_name)?.id ?? "",
      title: item.title, description: item.description ?? "", requirements: item.requirements ?? "",
      funding_available: item.funding_available ? "true" : "false",
      funding_amount: item.funding_amount?.toString() ?? "",
      funding_currency: item.funding_currency, deadline: item.deadline ?? "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        university_id: form.university_id, professor_id: form.professor_id || null,
        title: form.title, description: form.description || undefined,
        requirements: form.requirements || undefined, funding_available: form.funding_available === "true",
        funding_amount: form.funding_amount ? Number(form.funding_amount) : null,
        funding_currency: form.funding_currency, deadline: form.deadline || null,
      };
      if (modal.mode === "create") await adminCreateResearch(token, payload);
      else await adminUpdateResearch(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this research opportunity?")) return;
    try { await adminDeleteResearch(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">🔬 Research Opportunities</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add Research
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Title", "University", "Professor", "Funding", "Deadline", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3 text-white/60 max-w-[160px] truncate">{item.university?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white/60">{item.professor_name ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${item.funding_available ? "text-emerald-400" : "text-white/40"}`}
                      style={{ background: item.funding_available ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.07)" }}>
                      {item.funding_available ? (item.funding_amount ? `${item.funding_currency} ${Number(item.funding_amount).toLocaleString()}` : "Yes") : "No"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/60">{item.deadline ?? "—"}</td>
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
        <Modal title={modal.mode === "create" ? "Add Research Opportunity" : "Edit Research"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="University" required>
                <Select value={form.university_id} onChange={set("university_id")} required>
                  <option value="">Select university…</option>
                  {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </Select>
              </Field>
              <Field label="Professor (optional)">
                <Select value={form.professor_id} onChange={set("professor_id")}>
                  <option value="">None</option>
                  {professors.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </Select>
              </Field>
            </div>
            <Field label="Title" required><Input value={form.title} onChange={set("title")} placeholder="PhD Position in AI Safety" required /></Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Funded?">
                <Select value={form.funding_available} onChange={set("funding_available")}>
                  <option value="false">No funding</option>
                  <option value="true">Funded</option>
                </Select>
              </Field>
              <Field label="Funding Amount"><Input type="number" value={form.funding_amount} onChange={set("funding_amount")} placeholder="20000" /></Field>
              <Field label="Currency"><Input value={form.funding_currency} onChange={set("funding_currency")} placeholder="USD" maxLength={3} /></Field>
            </div>
            <Field label="Deadline"><Input type="date" value={form.deadline} onChange={set("deadline")} /></Field>
            <Field label="Description"><Textarea value={form.description} onChange={set("description")} /></Field>
            <Field label="Requirements"><Textarea value={form.requirements} onChange={set("requirements")} /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
