"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { products } from "@/lib/api";
import type { Product } from "@/lib/types";
export default function ProductSection({
  title,
  filter,
}: {
  title: string;
  filter: string;
}) {
  const [data, setData] = useState<Product[]>([]),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    products(filter + "&limit=4")
      .then((r) => setData(r.items))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filter]);
  return (
    <section className="container-main py-16">
      <div className="flex justify-between gap-4 items-end mb-8">
        <div>
          <p className="eyebrow mb-2">The collection</p>
          <h2 className="section-title uppercase">{title}</h2>
        </div>
        <Link
          href={"/shop?" + filter}
          className="text-xs uppercase font-extrabold border-b-2 border-brand pb-1"
        >
          View all →
        </Link>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((x) => (
            <div key={x} className="aspect-[4/5] bg-paper animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <p role="alert" className="text-brand">
          Unable to load products: {error}
        </p>
      ) : data.length ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {data.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      ) : (
        <p className="bg-paper py-10 text-center text-gray-500">
          New products are coming. Check back soon.
        </p>
      )}
    </section>
  );
}
