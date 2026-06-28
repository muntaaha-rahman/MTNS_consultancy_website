"use client";

import { useState, useEffect, FormEvent } from "react";
import { getInternships, getCountries, adminCreateInternship, adminUpdateInternship, adminDeleteInternship, InternshipProgram, Country } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const EMPTY = { country_id: "", company_name: "", title: "", description: "", duration_months: "", stipend: "", currency: "USD", deadline: "", requirements: "", application_url: "" };

export default function AdminInternships() {
  const token = getAccessToken() ?? "";
  const [items, setItems]     = useState<InternshipProgram[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]     = useState<{ open: boolean; mode: "create" | "edit"; item?: InternshipProgram }>({ open: false, mode: "create" });
  const [form, setForm]       = useState(EMPTY);
  const [saving, setSaving]   = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [it, c] = await Promise.all([getInternships({ size: 200 }), getCountries({ size: 200 })]);
      setItems(it.items); setCountries(c.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: InternshipProgram) {
    setForm({
      country_id: countries.find(c => c.name === item.country?.name)?.id ?? "",
      company_name: item.company_name, title: item.title, description: item.description ?? "",
      duration_months: item.duration_months?.toString() ?? "", stipend: item.stipend?.toString() ?? "",
      currency: item.currency, deadline: item.deadline ?? "", requirements: item.requirements ?? "",
      application_url: item.application_url ?? "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        country_id: form.country_id, company_name: form.company_name, title: form.title,
        description: form.description || undefined, duration_months: form.duration_months ? Number(form.duration_months) : null,
        stipend: form.stipend ? Number(form.stipend) : null, currency: form.currency,
        deadline: form.deadline || null, requirements: form.requirements || undefined,
        application_url: form.application_url || undefined,
      };
      if (modal.mode === "create") await adminCreateInternship(token, payload);
      else await adminUpdateInternship(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this internship?")) return;
    try { await adminDeleteInternship(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">💼 Internships</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add Internship
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Title", "Company", "Country", "Stipend", "Deadline", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3 text-white/60">{item.company_name}</td>
                  <td className="px-4 py-3 text-white/60">{item.country?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white/60">{item.stipend ? `${item.currency} ${Number(item.stipend).toLocaleString()}` : "Unpaid"}</td>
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
        <Modal title={modal.mode === "create" ? "Add Internship" : "Edit Internship"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Company Name" required><Input value={form.company_name} onChange={set("company_name")} placeholder="Google" required /></Field>
              <Field label="Country" required>
                <Select value={form.country_id} onChange={set("country_id")} required>
                  <option value="">Select country…</option>
                  {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Select>
              </Field>
            </div>
            <Field label="Position Title" required><Input value={form.title} onChange={set("title")} placeholder="Software Engineering Intern" required /></Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Duration (months)"><Input type="number" value={form.duration_months} onChange={set("duration_months")} placeholder="3" /></Field>
              <Field label="Stipend"><Input type="number" value={form.stipend} onChange={set("stipend")} placeholder="2000" /></Field>
              <Field label="Currency"><Input value={form.currency} onChange={set("currency")} placeholder="USD" maxLength={3} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Deadline"><Input type="date" value={form.deadline} onChange={set("deadline")} /></Field>
              <Field label="Application URL"><Input value={form.application_url} onChange={set("application_url")} placeholder="https://..." /></Field>
            </div>
            <Field label="Description"><Textarea value={form.description} onChange={set("description")} /></Field>
            <Field label="Requirements"><Textarea value={form.requirements} onChange={set("requirements")} /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
