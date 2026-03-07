import type { Product, ProductVariant } from "@/types/product";

export interface CartItem {
  id: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  notes?: string;
}

export interface OrderSummary {
  id: string;
  customerName: string;
  fulfillmentMode: string;
  fulfillmentDetail: string;
  total: number;
  paymentMethod: string;
  createdAt: string;
}
