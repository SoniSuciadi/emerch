"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => (
    <label className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
      {label && <span>{label}</span>}
      <input
        ref={ref}
        className={clsx(
          "rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] shadow-sm focus:border-[var(--accent)] focus:outline-none",
          error && "border-red-400",
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  ),
);

Input.displayName = "Input";
