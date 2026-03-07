"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Dialog, DialogRef } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Product, ProductVariant } from "@/types/product";
import { formatCurrency } from "@/lib/currency";
import type { CartItem } from "@/types/cart";

interface ProductDialogProps {
  onAdd: (item: CartItem) => void;
}

export const useProductDialog = () => {
  const dialogRef = useRef<DialogRef>(null);
  const [product, setProduct] = useState<Product | null>(null);

  const open = (item: Product) => {
    setProduct(item);
    dialogRef.current?.open();
  };

  const DialogComponent = ({ onAdd }: ProductDialogProps) => {
    const [variant, setVariant] = useState<ProductVariant | undefined>();
    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState("");

    useEffect(() => {
      setVariant(undefined);
      setQuantity(1);
      setNotes("");
    }, [product]);

    if (!product) return null;

    const price = product.price + (variant?.priceModifier ?? 0);

    return (
      <Dialog ref={dialogRef} title={product.name}>
        <div className="grid gap-6 lg:grid-cols-[240px,1fr]">
          <div className="relative h-48 w-full overflow-hidden rounded-2xl">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
          <div className="space-y-6">
            <p className="text-sm text-[var(--muted-foreground)]">{product.description}</p>
            {product.variants && (
              <div className="flex flex-wrap gap-3">
                {product.variants.map((option) => (
                  <button
                    key={option.id}
                    onClick={() =>
                      setVariant((prev) =>
                        prev?.id === option.id ? undefined : option,
                      )
                    }
                    className={`rounded-2xl border px-4 py-2 text-sm ${
                      variant?.id === option.id
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-[var(--border)]"
                    }`}
                  >
                    {option.label}
                    {option.priceModifier > 0 &&
                      ` (+${formatCurrency(option.priceModifier)})`}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center gap-4">
              <span className="text-sm text-[var(--muted-foreground)]">Jumlah</span>
              <div className="flex items-center gap-2 rounded-full bg-[var(--muted)] px-3 py-1">
                <button
                  className="text-lg"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  –
                </button>
                <span className="w-6 text-center text-base font-semibold">
                  {quantity}
                </span>
                <button className="text-lg" onClick={() => setQuantity((prev) => prev + 1)}>
                  +
                </button>
              </div>
            </div>
            <Input
              type="text"
              label="Catatan"
              placeholder="Tanpa bawang, ekstra saus, dll"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                onAdd({
                  id: `${product.id}-${variant?.id ?? "standard"}`,
                  product,
                  variant,
                  quantity,
                  notes: notes || undefined,
                });
                dialogRef.current?.close();
              }}
            >
              Tambahkan • {formatCurrency(price * quantity)}
            </Button>
          </div>
        </div>
      </Dialog>
    );
  };

  return { open, DialogComponent };
};
