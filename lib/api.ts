import type { Category, Product, PaginatedProducts } from "./types";
export const API =
  process.env.NEXT_PUBLIC_API_URL || "https://youngblood-backend.onrender.com/api";
const INTERNAL = process.env.API_INTERNAL_URL || API;
export async function request<T>(
  path: string,
  init: RequestInit = {},
  server = false,
): Promise<T> {
  const response = await fetch(`${server ? INTERNAL : API}${path}`, {
    ...init,
    credentials: server ? "omit" : "include",
    cache: init.cache || "no-store",
    headers: {
      ...(init.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...init.headers,
    },
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `HTTP ${response.status}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}
export const products = (qs = "") =>
  request<PaginatedProducts>(`/products${qs ? "?" + qs : ""}`);
export const categories = () => request<Category[]>("/categories");
export const product = (slug: string, server = false) =>
  request<Product>(`/products/${encodeURIComponent(slug)}`, {}, server);
export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
export function whatsAppLink(phone: string, p: Product | null, quantity = 1) {
  const message = p
    ? `Hello, I am interested in purchasing this product.\n\nProduct: ${p.name}\nPrice: ${formatPrice(p.price)}\nQuantity: ${quantity}\nProduct Link: ${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/products/${p.slug}\n\nPlease provide more details about ordering.`
    : "Hello Youngblood! I would like to know more about your products.";
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
