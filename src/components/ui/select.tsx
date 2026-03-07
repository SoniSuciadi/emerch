"use client";

import { forwardRef, SelectHTMLAttributes } from "react";
import clsx from "clsx";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className, children, ...props }, ref) => (
    <label className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
      {label && <span>{label}</span>}
      <select
        ref={ref}
        className={clsx(
          "rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] shadow-sm focus:border-[var(--accent)] focus:outline-none",
          error && "border-red-400",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  ),
);

Select.displayName = "Select";
