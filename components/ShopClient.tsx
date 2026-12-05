"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "./ProductCard";
import { products, categories } from "@/lib/api";
import type { Product, Category } from "@/lib/types";
import { SlidersHorizontal } from "lucide-react";
function ShopContent() {
  const params = useSearchParams();
  const router = useRouter();
  const [list, setList] = useState<Product[]>([]),
    [cats, setCats] = useState<Category[]>([]),
    [total, setTotal] = useState(0),
    [pages, setPages] = useState(0),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const q = params.get("q") || "",
    category = params.get("category") || "",
    sort = params.get("sort") || "newest",
    minPrice = params.get("minPrice") || "",
    maxPrice = params.get("maxPrice") || "",
    bestSeller = params.get("bestSeller") || "",
    newArrival = params.get("newArrival") || "",
    page = Number(params.get("page") || 1);
  const [search, setSearch] = useState(q),
    [min, setMin] = useState(minPrice),
    [max, setMax] = useState(maxPrice);
  useEffect(() => {
    setSearch(q);
    setMin(minPrice);
    setMax(maxPrice);
  }, [q, minPrice, maxPrice]);
  useEffect(() => {
    categories()
      .then(setCats)
      .catch(() => {});
  }, []);
  useEffect(() => {
    setLoading(true);
    setError("");
    products(params.toString())
      .then((r) => {
        setList(r.items);
        setTotal(r.total);
        setPages(r.pages);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [params]);
  function update(key: string, value: string) {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    p.delete("page");
    router.push("/shop?" + p.toString());
  }
  function priceSubmit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams(params.toString());
    if (min) p.set("minPrice", min);
    else p.delete("minPrice");
    if (max) p.set("maxPrice", max);
    else p.delete("maxPrice");
    p.delete("page");
    router.push("/shop?" + p.toString());
  }
  function goPage(p: number) {
    const q = new URLSearchParams(params.toString());
    q.set("page", String(p));
    router.push("/shop?" + q.toString());
    window.scrollTo({ top: 200, behavior: "smooth" });
  }
  return (
    <div className="container-main py-12">
      <div className="flex items-center gap-2 mb-8">
        <SlidersHorizontal className="text-brand" size={18} />
        <span className="text-sm font-bold">Find your fit</span>
        <span className="ml-auto text-sm text-gray-500">{total} products</span>
      </div>
      <div className="grid lg:grid-cols-[250px_1fr] gap-10">
        <aside className="space-y-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update("q", search);
            }}
          >
            <label className="label">Search products</label>
            <div className="flex">
              <input
                className="input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name"
              />
              <button className="btn-red text-xs">Go</button>
            </div>
          </form>
          <div>
            <label className="label">Categories</label>
            <select
              className="input"
              value={category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="">All categories</option>
              {cats.map((c) => (
                <option key={c._id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <form onSubmit={priceSubmit}>
            <label className="label">Price range (₹)</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                placeholder="Min"
                className="input min-w-0"
              />
              <input
                type="number"
                min="0"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                placeholder="Max"
                className="input min-w-0"
              />
            </div>
            <button className="btn-outline w-full mt-2 text-xs">
              Apply price
            </button>
          </form>
          <div className="flex flex-col gap-3 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={bestSeller === "true"}
                onChange={(e) =>
                  update("bestSeller", e.target.checked ? "true" : "")
                }
              />{" "}
              Best sellers only
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={newArrival === "true"}
                onChange={(e) =>
                  update("newArrival", e.target.checked ? "true" : "")
                }
              />{" "}
              New arrivals only
            </label>
          </div>
          <button
            onClick={() => router.push("/shop")}
            className="text-xs underline text-gray-500"
          >
            Clear filters
          </button>
        </aside>
        <div>
          <div className="flex justify-end mb-6">
            <select
              className="input !w-auto text-sm"
              aria-label="Sort products"
              value={sort}
              onChange={(e) => update("sort", e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="best_selling">Best selling</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-[4/5] bg-paper animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-6"
            >
              <h2 className="text-lg font-bold text-red-700">
                Unable to load products
              </h2>

              <p className="mt-2 text-sm text-red-600">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-red mt-5"
              >
                Try again
              </button>
            </div>
          ) : list.length ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-5 md:gap-7">
              {list.map((p) => (
                <ProductCard product={p} key={p._id} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center bg-paper">
              <h2 className="text-2xl font-black">No matches found</h2>
              <p className="text-gray-500 mt-2">
                Try different search terms or filters.
              </p>
            </div>
          )}
          {pages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex justify-center gap-2 mt-12"
            >
              <button
                className="btn-outline text-xs"
                disabled={page <= 1}
                onClick={() => goPage(page - 1)}
              >
                Previous
              </button>
              <span className="px-4 py-3 text-sm">
                {page} / {pages}
              </span>
              <button
                className="btn-outline text-xs"
                disabled={page >= pages}
                onClick={() => goPage(page + 1)}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
export default function ShopClient() {
  return (
    <Suspense
      fallback={<div className="container-main py-16">Loading shop…</div>}
    >
      <ShopContent />
    </Suspense>
  );
}
