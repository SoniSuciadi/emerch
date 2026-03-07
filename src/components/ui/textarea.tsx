"use client";

import { forwardRef, TextareaHTMLAttributes } from "react";
import clsx from "clsx";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className, ...props }, ref) => (
    <label className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
      {label && <span>{label}</span>}
      <textarea
        ref={ref}
        className={clsx(
          "min-h-[120px] rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] shadow-sm focus:border-[var(--accent)] focus:outline-none",
          error && "border-red-400",
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  ),
);

TextArea.displayName = "TextArea";
