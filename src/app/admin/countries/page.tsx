"use client";

import { useState, useEffect, FormEvent } from "react";
import { getCountries, adminCreateCountry, adminUpdateCountry, adminDeleteCountry, Country } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { Modal, Field, Input, SaveBar } from "@/components/admin/Modal";

const EMPTY = { name: "", code: "", flag_url: "", region: "" };

export default function AdminCountries() {
  const token = getAccessToken() ?? "";
  const [items, setItems]   = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]   = useState<{ open: boolean; mode: "create" | "edit"; item?: Country }>({ open: false, mode: "create" });
  const [form, setForm]     = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetch(); }, []);

  async function fetch() {
    setLoading(true);
    try { const d = await getCountries({ size: 200 }); setItems(d.items); }
    catch { /* silent */ }
    finally { setLoading(false); }
  }

  function openCreate() { setForm(EMPTY); setModal({ open: true, mode: "create" }); }
  function openEdit(item: Country) {
    setForm({ name: item.name, code: item.code, flag_url: item.flag_url ?? "", region: item.region ?? "" });
    setModal({ open: true, mode: "edit", item });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { name: form.name, code: form.code.toUpperCase(), flag_url: form.flag_url || undefined, region: form.region || undefined };
      if (modal.mode === "create") await adminCreateCountry(token, payload);
      else await adminUpdateCountry(token, modal.item!.id, payload);
      setModal({ open: false, mode: "create" }); await fetch();
    } catch (err) { alert(err instanceof Error ? err.message : "Error"); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this country?")) return;
    try { await adminDeleteCountry(token, id); await fetch(); }
    catch (err) { alert(err instanceof Error ? err.message : "Error"); }
  }

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white font-black text-3xl mb-1">🌍 Countries</h1>
          <p className="text-white/40 text-sm">{items.length} total</p>
        </div>
        <button
          onClick={openCreate}
          className="px-5 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
        >
          + Add Country
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" /></div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.09)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <tr>
                {["Flag", "Name", "Code", "Region", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-white/50 font-bold text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={item.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 text-lg">{item.flag_url ? <img src={item.flag_url} className="w-7 h-5 object-cover rounded" alt="" /> : "—"}</td>
                  <td className="px-4 py-3 text-white font-semibold">{item.name}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs font-black text-white/70" style={{ background: "rgba(255,255,255,0.1)" }}>{item.code}</span></td>
                  <td className="px-4 py-3 text-white/60">{item.region ?? "—"}</td>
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
        <Modal title={modal.mode === "create" ? "Add Country" : "Edit Country"} onClose={() => setModal({ open: false, mode: "create" })}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Country Name" required><Input value={form.name} onChange={set("name")} placeholder="United Kingdom" required /></Field>
            <Field label="ISO Code (2 letters)" required><Input value={form.code} onChange={set("code")} placeholder="GB" maxLength={2} required /></Field>
            <Field label="Flag URL"><Input value={form.flag_url} onChange={set("flag_url")} placeholder="https://..." /></Field>
            <Field label="Region"><Input value={form.region} onChange={set("region")} placeholder="Europe" /></Field>
            <SaveBar onCancel={() => setModal({ open: false, mode: "create" })} saving={saving} mode={modal.mode} />
          </form>
        </Modal>
      )}
    </div>
  );
}
