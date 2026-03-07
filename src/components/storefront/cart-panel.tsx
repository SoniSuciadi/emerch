"use client";

import { useMemo } from "react";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/currency";
import { Button } from "@/components/ui/button";

interface CartPanelProps {
  onCheckout: () => void;
}

export const CartPanel = ({ onCheckout }: CartPanelProps) => {
  const { items, total, updateQuantity, removeItem } = useCart();

  const subtotalDetail = useMemo(() => {
    const tax = total * 0.1;
    const service = total * 0.05;
    return { tax, service, grandTotal: total + tax + service };
  }, [total]);

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--muted-foreground)]">
            Pesanan
          </p>
          <h3 className="text-2xl font-semibold text-[var(--foreground)]">
            {formatCurrency(subtotalDetail.grandTotal)}
          </h3>
        </div>
        <span className="rounded-full bg-[var(--muted)] px-3 py-1 text-sm">
          {items.length} item
        </span>
      </div>
      <div className="space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-[var(--muted-foreground)]">
            Keranjang kosong. Pilih menu favoritmu!
          </p>
        )}
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--foreground)]">{item.product.name}</p>
                {item.variant && (
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {item.variant.label}
                  </p>
                )}
              </div>
              <button
                className="text-xs text-red-500"
                onClick={() => removeItem(item.id)}
              >
                Hapus
              </button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 rounded-full bg-[var(--muted)] px-3 py-1">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  –
                </button>
                <span className="w-6 text-center font-medium">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <span className="font-semibold">
                {formatCurrency(
                  (item.product.price + (item.variant?.priceModifier ?? 0)) *
                    item.quantity,
                )}
              </span>
            </div>
            {item.notes && (
              <p className="text-xs text-[var(--muted-foreground)]">{item.notes}</p>
            )}
          </div>
        ))}
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-[var(--muted-foreground)]">
          <span>Subtotal</span>
          <span>{formatCurrency(total)}</span>
        </div>
        <div className="flex justify-between text-[var(--muted-foreground)]">
          <span>Tax 10%</span>
          <span>{formatCurrency(subtotalDetail.tax)}</span>
        </div>
        <div className="flex justify-between text-[var(--muted-foreground)]">
          <span>Service 5%</span>
          <span>{formatCurrency(subtotalDetail.service)}</span>
        </div>
      </div>
      <Button
        variant="secondary"
        fullWidth
        disabled={!items.length}
        onClick={onCheckout}
      >
        Lanjut ke Checkout
      </Button>
    </div>
  );
};
