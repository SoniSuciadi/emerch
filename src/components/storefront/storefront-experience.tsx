"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { merchantProfile, products, featuredPerks } from "@/data/menu";
import { FulfillmentToggle } from "@/components/storefront/fulfillment-toggle";
import { ProductCard } from "@/components/storefront/product-card";
import { useProductDialog } from "@/components/storefront/product-dialog";
import { CartPanel } from "@/components/storefront/cart-panel";
import { CheckoutForm, CheckoutFormValues } from "@/components/storefront/checkout-form";
import { OrderConfirmation } from "@/components/storefront/order-confirmation";
import { useCart } from "@/context/cart-context";
import type { FulfillmentMode } from "@/types/product";
import type { OrderSummary } from "@/types/cart";
import { formatCurrency } from "@/lib/currency";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const StorefrontExperience = () => {
  const [mode, setMode] = useState<FulfillmentMode>(merchantProfile.fulfillmentModes[0]);
  const { addItem, clear, total } = useCart();
  const { open, DialogComponent } = useProductDialog();
  const [stage, setStage] = useState<"browse" | "checkout" | "confirmation">("browse");
  const [orderSummary, setOrderSummary] = useState<OrderSummary | null>(null);

  const heroStats = useMemo(
    () => [
      { label: "Rating", value: `${merchantProfile.rating} (${merchantProfile.reviewCount})` },
      {
        label: "Estimasi antar",
        value: `${merchantProfile.deliveryEstimateMinutes[0]}-${merchantProfile.deliveryEstimateMinutes[1]} menit`,
      },
      { label: "Kategori", value: merchantProfile.category === "food" ? "Kuliner" : "Barang" },
    ],
    [],
  );

  const handleCheckoutSuccess = (values: CheckoutFormValues) => {
    const tax = total * 0.1;
    const service = total * 0.05;
    const summary: OrderSummary = {
      id: `EM${Math.floor(Math.random() * 90000 + 10000)}`,
      customerName: values.customerName,
      fulfillmentMode: values.fulfillmentMode,
      fulfillmentDetail:
        values.fulfillmentMode === "dine-in"
          ? `Makan di tempat • Meja ${values.tableNumber}`
          : values.fulfillmentMode === "takeaway"
          ? `Ambil dalam ${values.pickupTime} menit`
          : values.deliveryAddress ?? "Antar ke lokasi",
      total: total + tax + service,
      paymentMethod: values.paymentMethod,
      createdAt: new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
    };
    setOrderSummary(summary);
    setStage("confirmation");
    clear();
  };

  return (
    <div className="space-y-10 pb-24">
      <header className="rounded-[32px] bg-white p-6 shadow-soft md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <Badge tone="accent">{merchantProfile.location}</Badge>
            <div>
              <h1 className="text-4xl font-semibold text-[var(--foreground)]">
                {merchantProfile.name}
              </h1>
              <p className="text-lg text-[var(--muted-foreground)]">
                {merchantProfile.tagline}
              </p>
            </div>
            <FulfillmentToggle modes={merchantProfile.fulfillmentModes} value={mode} onChange={setMode} />
          </div>
          <div className="flex gap-6">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                  {stat.label}
                </p>
                <p className="text-2xl font-semibold text-[var(--foreground)]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {featuredPerks.map((perk) => (
            <div key={perk.title} className="rounded-2xl bg-[var(--muted)]/60 p-4">
              <p className="text-sm font-medium text-[var(--foreground)]">{perk.title}</p>
              <p className="text-xs text-[var(--muted-foreground)]">{perk.subtitle}</p>
            </div>
          ))}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className={clsx("space-y-6", stage !== "browse" && "opacity-60") }>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-[var(--foreground)]">Menu unggulan</h2>
            <span className="text-sm text-[var(--muted-foreground)]">
              {products.length} pilihan siap {mode === "delivery" ? "diantar" : "dinikmati"}
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={open} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {stage === "browse" && (
            <CartPanel onCheckout={() => setStage("checkout")} />
          )}
          {stage === "checkout" && (
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-[var(--muted-foreground)]">
                    Checkout
                  </p>
                  <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                    {formatCurrency(total)}
                  </h3>
                </div>
                <Button variant="ghost" onClick={() => setStage("browse")}>Kembali</Button>
              </div>
              <CheckoutForm initialMode={mode} onSuccess={handleCheckoutSuccess} />
            </div>
          )}
          {stage === "confirmation" && orderSummary && (
            <OrderConfirmation order={orderSummary} onBackToHome={() => setStage("browse")} />
          )}
        </div>
      </div>

      <DialogComponent onAdd={addItem} />
    </div>
  );
};
