"use client";

import { useState, useEffect, FormEvent } from "react";
import { getScholarships, getUniversities, adminCreateScholarship, adminUpdateScholarship, adminDeleteScholarship, Scholarship, University } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, Textarea, Select, SaveBar } from "@/components/admin/Modal";

const TYPES = ["full", "partial", "fee_waiver", "stipend"];
const EMPTY = { university_id: "", name: "", provider: "", amount: "", currency: "USD", scholarship_type: "full", eligibility: "", deadline: "", description: "", application_url: "" };

export default function AdminScholarships() {
  const token = getAccessToken() ?? "";
  const [items, setItems]             = useState<Scholarship[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modal, setModal]             = useState<{ open: boolean; mode: "create" | "edit"; item?: Scholarship }>({ open: false, mode: "create" });
  const [form, setForm]               = useState(EMPTY);
  const [saving, setSaving]           = useState(false);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [s, u] = await Promise.all([getScholarships({ size: 200 }), getUniversities({ size: 200 })]);
      setItems(s.items); setUniversities(u.items);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: Scholarship) {
    setForm({
      university_id: universities.find(u => u.name === item.university?.name)?.id ?? "",
      name: item.name, provider: item.provider ?? "",
      amount: item.amount?.toString() ?? "", currency: item.currency,
      scholarship_type: item.scholarship_type ?? "full", eligibility: item.eligibility ?? "",
      deadline: item.deadline ?? "", description: item.description ?? "", application_url: item.application_url ?? "",
    });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        university_id: form.university_id || null, name: form.name, provider: form.provider || undefined,
        amount: form.amount ? Number(form.amount) : null, currency: form.currency,
        scholarship_type: form.scholarship_type || null, eligibility: form.eligibility || undefined,
        deadline: form.deadline || null, description: form.description || undefined,
        application_url: form.application_url || undefined,
      };
      if (modal.mode === "create") await adminCreateScholarship(token, payload);
      else await adminUpdateScholarship(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetchAll();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this scholarship?")) return;
    try { await adminDeleteScholarship(token, id); await fetchAll(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const typeColor: Record<string, string> = { full: "#10b981", partial: "#4f46e5", fee_waiver: "#f59e0b", stipend: "#06b6d4" };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">🏆 Scholarships</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button onClick={openCreate} className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
          + Add Scholarship
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>{["Name", "Type", "Amount", "Provider", "Deadline", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-white font-semibold max-w-xs truncate">{item.name}</td>
                  <td className="px-4 py-3">
                    {item.scholarship_type && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold capitalize"
                        style={{ background: `${typeColor[item.scholarship_type] ?? "#6b7280"}20`, color: typeColor[item.scholarship_type] ?? "#9ca3af" }}>
                        {item.scholarship_type.replace("_", " ")}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-white/60">{item.amount ? `${item.currency} ${Number(item.amount).toLocaleString()}` : "—"}</td>
                  <td className="px-4 py-3 text-white/60">{item.provider ?? "—"}</td>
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
        <Modal title={modal.mode === "create" ? "Add Scholarship" : "Edit Scholarship"} onClose={() => setModal({ open: false, mode: "create" })} wide>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Scholarship Name" required><Input value={form.name} onChange={set("name")} placeholder="Chevening Scholarship" required /></Field>
              <Field label="Provider"><Input value={form.provider} onChange={set("provider")} placeholder="UK Government" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="University (optional)">
                <Select value={form.university_id} onChange={set("university_id")}>
                  <option value="">Any / None</option>
                  {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </Select>
              </Field>
              <Field label="Type">
                <Select value={form.scholarship_type} onChange={set("scholarship_type")}>
                  {TYPES.map(t => <option key={t} value={t}>{t.replace("_", " ")}</option>)}
                </Select>
              </Field>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Amount"><Input type="number" value={form.amount} onChange={set("amount")} placeholder="50000" /></Field>
              <Field label="Currency"><Input value={form.currency} onChange={set("currency")} placeholder="USD" maxLength={3} /></Field>
              <Field label="Deadline"><Input type="date" value={form.deadline} onChange={set("deadline")} /></Field>
            </div>
            <Field label="Application URL"><Input value={form.application_url} onChange={set("application_url")} placeholder="https://..." /></Field>
            <Field label="Eligibility"><Textarea value={form.eligibility} onChange={set("eligibility")} placeholder="Open to students from…" /></Field>
            <Field label="Description"><Textarea value={form.description} onChange={set("description")} /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
