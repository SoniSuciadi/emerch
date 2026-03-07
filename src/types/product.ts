export type FulfillmentMode = "dine-in" | "takeaway" | "delivery" | "pickup";

export interface ProductVariant {
  id: string;
  label: string;
  priceModifier: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags?: string[];
  spicyLevel?: 0 | 1 | 2 | 3;
  availability?: "available" | "sold-out";
  variants?: ProductVariant[];
}

export interface MerchantProfile {
  name: string;
  tagline: string;
  category: "food" | "goods";
  location: string;
  rating: number;
  reviewCount: number;
  brandColor: string;
  accentColor: string;
  fulfillmentModes: FulfillmentMode[];
  deliveryEstimateMinutes: [number, number];
}
