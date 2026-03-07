"use client";

import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "neutral" | "accent";
}

export const Badge = ({ children, tone = "neutral" }: BadgeProps) => (
  <span
    className={clsx(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
      tone === "neutral" && "bg-[var(--muted)] text-[var(--muted-foreground)]",
      tone === "accent" && "bg-[var(--accent)]/10 text-[var(--accent)]",
    )}
  >
    {children}
  </span>
);
