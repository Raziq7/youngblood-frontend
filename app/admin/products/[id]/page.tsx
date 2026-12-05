"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import ProductForm from "@/components/ProductForm";
import { request } from "@/lib/api";
import type { Product } from "@/lib/types";
export default function EditProduct() {
  const id = useParams().id as string;
  const [p, setP] = useState<Product | null>(null),
    [error, setError] = useState("");
  useEffect(() => {
    request<Product>("/admin/products/" + id)
      .then(setP)
      .catch((e) => setError(e.message));
  }, [id]);
  return (
    <AdminShell>
      <h2 className="text-xl font-black mb-8">EDIT PRODUCT</h2>
      {error ? (
        <p className="text-brand">{error}</p>
      ) : p ? (
        <ProductForm product={p} />
      ) : (
        <p>Loading product…</p>
      )}
    </AdminShell>
  );
}
