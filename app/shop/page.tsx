import ShopClient from "@/components/ShopClient";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Browse all Youngblood products, filter by category and price, and order via WhatsApp.",
};
export default function Shop() {
  return (
    <main>
      <section className="bg-paper py-14">
        <div className="container-main">
          <p className="eyebrow mb-3">Discover your next look</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-.07em] uppercase">
            The shop<span className="text-brand">.</span>
          </h1>
          <p className="text-gray-500 mt-4">
            Browse the latest Youngblood collection.
          </p>
        </div>
      </section>
      <ShopClient />
    </main>
  );
}
