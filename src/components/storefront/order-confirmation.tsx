"use client";

import { Button } from "@/components/ui/button";
import type { OrderSummary } from "@/types/cart";
import { formatCurrency } from "@/lib/currency";

interface OrderConfirmationProps {
  order: OrderSummary;
  onBackToHome: () => void;
}

export const OrderConfirmation = ({ order, onBackToHome }: OrderConfirmationProps) => (
  <div className="space-y-6 rounded-3xl bg-white p-6 text-center shadow-soft">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)]/10 text-4xl text-[var(--accent)]">
      ✓
    </div>
    <div>
      <p className="text-sm uppercase tracking-wider text-[var(--muted-foreground)]">
        Pesanan berhasil diproses
      </p>
      <h2 className="text-3xl font-semibold text-[var(--foreground)]">
        #{order.id}
      </h2>
    </div>
    <div className="space-y-1 text-sm text-[var(--muted-foreground)]">
      <p>Atas nama {order.customerName}</p>
      <p>{order.fulfillmentDetail}</p>
      <p>Metode bayar {order.paymentMethod.toUpperCase()}</p>
      <p>Total {formatCurrency(order.total)}</p>
      <p className="text-xs">Dibuat {order.createdAt}</p>
    </div>
    <Button variant="primary" fullWidth onClick={onBackToHome}>
      Kembali ke menu
    </Button>
  </div>
);
