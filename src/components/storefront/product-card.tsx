"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/lib/currency";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export const ProductCard = ({ product, onSelect }: ProductCardProps) => (
  <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-soft">
    <div className="relative h-48 w-full overflow-hidden rounded-2xl">
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover"
      />
      <div className="absolute left-3 top-3 flex gap-2">
        {product.tags?.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          {product.name}
        </h3>
        <span className="text-sm font-medium text-[var(--accent)]">
          {formatCurrency(product.price)}
        </span>
      </div>
      <p className="text-sm text-[var(--muted-foreground)]">
        {product.description}
      </p>
    </div>
    <Button
      variant="secondary"
      onClick={() => onSelect(product)}
      disabled={product.availability === "sold-out"}
    >
      {product.availability === "sold-out" ? "Habis" : "Tambah"}
    </Button>
  </div>
);
