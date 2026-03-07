"use client";

import clsx from "clsx";
import type { FulfillmentMode } from "@/types/product";

interface FulfillmentToggleProps {
  modes: FulfillmentMode[];
  value: FulfillmentMode;
  onChange: (mode: FulfillmentMode) => void;
}

const labels: Record<FulfillmentMode, string> = {
  "dine-in": "Makan di Tempat",
  takeaway: "Ambil Sendiri",
  delivery: "Antar",
  pickup: "Ambil di Toko",
};

export const FulfillmentToggle = ({
  modes,
  value,
  onChange,
}: FulfillmentToggleProps) => (
  <div className="flex flex-wrap gap-2 rounded-3xl bg-white p-2 shadow-soft">
    {modes.map((mode) => (
      <button
        key={mode}
        onClick={() => onChange(mode)}
        className={clsx(
          "rounded-3xl px-4 py-2 text-sm font-medium transition",
          value === mode
            ? "bg-[var(--accent)] text-white"
            : "text-[var(--muted-foreground)]",
        )}
      >
        {labels[mode]}
      </button>
    ))}
  </div>
);
