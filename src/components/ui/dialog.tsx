"use client";

import {
  forwardRef,
  ReactNode,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import clsx from "clsx";

export interface DialogRef {
  open: () => void;
  close: () => void;
}

interface DialogProps {
  title?: string;
  children: ReactNode;
  wide?: boolean;
}

export const Dialog = forwardRef<DialogRef, DialogProps>(
  ({ title, children, wide }, ref) => {
    const [open, setOpen] = useState(false);
    const overlayRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      open: () => setOpen(true),
      close: () => setOpen(false),
    }));

    if (!open) return null;

    return (
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 px-4 pb-6 pt-10 sm:items-center"
        onClick={(event) => {
          if (event.target === overlayRef.current) setOpen(false);
        }}
      >
        <div
          className={clsx(
            "glass-panel w-full max-w-2xl space-y-6 bg-white p-6 shadow-soft",
            wide && "max-w-3xl",
          )}
        >
          {title && (
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                {title}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-[var(--muted)] px-3 py-1 text-sm"
              >
                Esc
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    );
  },
);

Dialog.displayName = "Dialog";
