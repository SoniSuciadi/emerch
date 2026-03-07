import type { MerchantProfile, Product } from "@/types/product";

export const merchantProfile: MerchantProfile = {
  name: "Emerch Eatery",
  tagline: "Comfort food & curated goods in one tap",
  category: "food",
  location: "Jakarta Selatan",
  rating: 4.9,
  reviewCount: 1284,
  brandColor: "#0F172A",
  accentColor: "#E11D48",
  fulfillmentModes: ["dine-in", "takeaway", "delivery"],
  deliveryEstimateMinutes: [25, 40],
};

export const featuredPerks = [
  { title: "Gratis ongkir", subtitle: "Min. belanja Rp75.000" },
  { title: "Point loyalty", subtitle: "2x poin akhir pekan" },
  { title: "Pick up express", subtitle: "Ready < 10 menit" },
];

const image = (path: string) =>
  `https://images.unsplash.com/${path}?auto=format&fit=crop&w=800&q=80`;

export const products: Product[] = [
  {
    id: "rendang-rice-bowl",
    name: "Rendang Rice Bowl",
    description: "Rendang sapi slow-cook, sambal hijau, dan acar nanas.",
    price: 52000,
    image: image("photo-1470337458703-46ad1756a187"),
    tags: ["Signature", "Pedas"],
    spicyLevel: 2,
    variants: [
      { id: "standard", label: "Regular", priceModifier: 0 },
      { id: "double-protein", label: "Double Protein", priceModifier: 18000 },
    ],
  },
  {
    id: "butter-milk-chicken",
    name: "Buttermilk Crispy Chicken",
    description: "Ayam krispi saus honey-butter, coleslaw, brioche bun.",
    price: 48000,
    image: image("photo-1504674900247-0877df9cc836"),
    tags: ["Best Seller"],
  },
  {
    id: "kale-juice",
    name: "Green Kale Juice",
    description: "Kale, apple, cucumber, cold-pressed.",
    price: 28000,
    image: image("photo-1502741338009-cac2772e18bc"),
    tags: ["Sehat"],
  },
  {
    id: "merch-tote",
    name: "Emerch Canvas Tote",
    description: "Tote bag premium untuk belanja harian.",
    price: 155000,
    image: image("photo-1500530855697-b586d89ba3ee"),
    tags: ["Merch"],
    availability: "available",
  },
  {
    id: "filter-coffee",
    name: "Filter Coffee Beans 250g",
    description: "Blend house roast dengan tasting notes cokelat & citrus.",
    price: 130000,
    image: image("photo-1485808191679-5f86510681a2"),
    tags: ["Beans"],
    availability: "available",
  },
];
