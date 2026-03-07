import { CartProvider } from "@/context/cart-context";
import { StorefrontExperience } from "@/components/storefront/storefront-experience";

export default function HomePage() {
  return (
    <CartProvider>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-0">
        <StorefrontExperience />
      </main>
    </CartProvider>
  );
}
