"use client";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

// Passthrough wrapper — content is always visible.
// Kept as client component so existing imports don't break.
export default function ScrollReveal({ children, className = "" }: Props) {
  return <div className={className}>{children}</div>;
}
