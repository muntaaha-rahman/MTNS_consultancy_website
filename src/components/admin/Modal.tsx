"use client";

import { ReactNode, useEffect } from "react";

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}

export function Modal({ title, onClose, children, wide }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={`w-full ${wide ? "max-w-2xl" : "max-w-lg"} rounded-2xl shadow-2xl flex flex-col max-h-[90vh]`}
        style={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.10)" }}
      >
        <div className="flex items-center justify-between px-6 py-5 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-white font-black text-lg">{title}</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white text-3xl leading-none transition-colors">×</button>
        </div>
        <div className="overflow-y-auto px-6 py-5 flex-1">{children}</div>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({ label, required, children }: FieldProps) {
  return (
    <div>
      <label className="block text-xs font-bold text-white/60 mb-1.5 uppercase tracking-wider">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "white",
} as const;

const inputClass = "w-full rounded-xl px-3 py-2.5 text-sm placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={inputClass} style={inputStyle} {...props} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${inputClass} resize-none`} style={inputStyle} rows={3} {...props} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={inputClass}
      style={{ ...inputStyle, colorScheme: "dark" }}
      {...props}
    />
  );
}

interface SaveBarProps {
  onCancel: () => void;
  saving: boolean;
  mode: "create" | "edit";
}
export function SaveBar({ onCancel, saving, mode }: SaveBarProps) {
  return (
    <div className="flex gap-3 pt-4 mt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <button
        type="button"
        onClick={onCancel}
        className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white/60 hover:text-white transition-colors"
        style={{ border: "1px solid rgba(255,255,255,0.15)" }}
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className="flex-1 py-2.5 rounded-xl text-sm font-black text-white transition-all disabled:opacity-60"
        style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
      >
        {saving ? "Saving..." : mode === "create" ? "Create" : "Save Changes"}
      </button>
    </div>
  );
}
