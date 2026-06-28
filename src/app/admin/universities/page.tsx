"use client";

import { useState, useEffect, FormEvent } from "react";
import { getUniversities, getCountries, adminCreateUniversity, adminUpdateUniversity, adminDeleteUniversity, University, Country } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const EMPTY = { country_id: "", name: "", city: "", website: "", logo_url: "", ranking_qs: "", ranking_the: "", total_students: "", description: "" };

export default function AdminUniversities() {
  const token = getAccessToken() ?? "";
  const [items, setItems]       = useState<University[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState<{ open: boolean; mode: "create" | "edit"; item?: University }>({ open: false, mode: "create" });
  const [form, setForm]         = useState(EMPTY);
  const [saving, setSaving]     = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [u, c] = await Promise.all([getUniversities({ size: 200 }), getCountries({ size: 200 })]);
      setItems(u.items); setCountries(c.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: University) {
    setForm({
      country_id: (item as University & { country_id?: string }).country_id ?? countries.find(c => c.name === (item.country as unknown as { name: string })?.name)?.id ?? "",
      name: item.name, city: item.city, website: item.website ?? "", logo_url: item.logo_url ?? "",
      ranking_qs: item.ranking_qs?.toString() ?? "", ranking_the: item.ranking_the?.toString() ?? "",
      total_students: item.total_students?.toString() ?? "", description: item.description ?? "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        country_id: form.country_id, name: form.name, city: form.city,
        website: form.website || undefined, logo_url: form.logo_url || undefined,
        ranking_qs: form.ranking_qs ? Number(form.ranking_qs) : null,
        ranking_the: form.ranking_the ? Number(form.ranking_the) : null,
        total_students: form.total_students ? Number(form.total_students) : null,
        description: form.description || undefined,
      };
      if (modal.mode === "create") await adminCreateUniversity(token, payload);
      else await adminUpdateUniversity(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this university?")) return;
    try { await adminDeleteUniversity(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">🏛️ Universities</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add University
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Name", "City", "Country", "QS Rank", "Status", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold max-w-xs truncate">{item.name}</td>
                  <td className="px-4 py-3 text-white/60">{item.city}</td>
                  <td className="px-4 py-3 text-white/60">{(item.country as unknown as { name: string })?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-white/60">{item.ranking_qs ?? "—"}</td>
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
        <Modal title={modal.mode === "create" ? "Add University" : "Edit University"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Country" required>
              <Select value={form.country_id} onChange={set("country_id")} required>
                <option value="">Select country…</option>
                {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="University Name" required><Input value={form.name} onChange={set("name")} placeholder="University of Oxford" required /></Field>
              <Field label="City" required><Input value={form.city} onChange={set("city")} placeholder="Oxford" required /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Website"><Input value={form.website} onChange={set("website")} placeholder="https://ox.ac.uk" /></Field>
              <Field label="Logo URL"><Input value={form.logo_url} onChange={set("logo_url")} placeholder="https://..." /></Field>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="QS Rank"><Input type="number" value={form.ranking_qs} onChange={set("ranking_qs")} placeholder="1" /></Field>
              <Field label="THE Rank"><Input type="number" value={form.ranking_the} onChange={set("ranking_the")} placeholder="1" /></Field>
              <Field label="Total Students"><Input type="number" value={form.total_students} onChange={set("total_students")} placeholder="20000" /></Field>
            </div>
            <Field label="Description"><Textarea value={form.description} onChange={set("description")} placeholder="About the university…" /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
