"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Category, Product, ProductImage } from "@/lib/types";
import { categories, request, API } from "@/lib/api";
const blank = {
  name: "",
  slug: "",
  description: "",
  shortDescription: "",
  price: 0,
  originalPrice: null as number | null,
  category: "",
  images: [] as ProductImage[],
  primaryImageIndex: 0,
  inStock: true,
  bestSeller: false,
  newArrival: false,
  specifications: {} as Record<string, string>,
};
export default function ProductForm({ product: p }: { product?: Product }) {
  const [form, setForm] = useState(() => ({
    ...blank,
    name: p?.name ?? "",
    slug: p?.slug ?? "",
    description: p?.description ?? "",
    shortDescription: p?.shortDescription ?? "",
    price: p?.price ?? 0,
    originalPrice: p?.originalPrice ?? null,
    category:
      typeof p?.category === "object" && p.category !== null
        ? p.category._id
        : (p?.category ?? ""),
    images: p?.images ?? [],
    primaryImageIndex: p?.primaryImageIndex ?? 0,
    inStock: p?.inStock ?? true,
    bestSeller: p?.bestSeller ?? false,
    newArrival: p?.newArrival ?? false,
    specifications: p?.specifications ?? {},
  }));

  console.log(p, "ppppppppppppppppppppppppppppppppppp");
  console.log(form, "formformformformformformformform");

  const [cats, setCats] = useState<Category[]>([]),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [error, setError] = useState(""),
    [specText, setSpecText] = useState(
      p?.specifications
        ? Object.entries(p.specifications)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n")
        : "",
    );
  const router = useRouter();
  useEffect(() => {
    categories()
      .then(setCats)
      .catch((e) => setError(e.message));
  }, []);

  function isValidCategory(value: string) {
    return (
      /^[a-fA-F0-9]{24}$/.test(value) ||
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    );
  }

  function getErrorMessage(error: unknown) {
    if (error instanceof Error) return error.message;
    return "Something went wrong. Please try again.";
  }

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function onName(name: string) {
    setForm((f) => ({
      ...f,
      name,
      ...(!p
        ? {
            slug: name
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  }
  // async function save(e: React.FormEvent) {
  //   e.preventDefault();
  //   if (busy || uploading) return;

  //   setError("");

  //   if (!form.name.trim()) {
  //     setError("Product name is required");
  //     return;
  //   }

  //   if (!form.slug.trim()) {
  //     setError("Product slug is required");
  //     return;
  //   }

  //   if (!form.description.trim()) {
  //     setError("Product description is required");
  //     return;
  //   }

  //   if (!Number.isFinite(form.price) || form.price < 0) {
  //     setError("Enter a valid product price");
  //     return;
  //   }

  //   if (!isValidCategory(String(form.category))) {
  //     setError("Please select a valid product category");
  //     return;
  //   }

  //   if (
  //     form.originalPrice !== null &&
  //     (!Number.isFinite(form.originalPrice) || form.originalPrice < form.price)
  //   ) {
  //     setError("Original price must be at least the selling price");
  //     return;
  //   }

  //   setBusy(true);

  //   const specifications: Record<string, string> = {};

  //   for (const line of specText.split("\n")) {
  //     const idx = line.indexOf(":");

  //     if (idx > 0) {
  //       specifications[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  //     }
  //   }

  //   try {
  //     const data = {
  //       ...form,
  //       price: Number(form.price),
  //       originalPrice:
  //         form.originalPrice === null ? null : Number(form.originalPrice),
  //       specifications,
  //     };

  //     await request(p ? `/products/${p._id}` : "/products", {
  //       method: p ? "PUT" : "POST",
  //       body: JSON.stringify(data),
  //     });

  //     router.push("/admin/products");
  //     router.refresh();
  //   } catch (error) {
  //     setError(getErrorMessage(error));
  //   } finally {
  //     setBusy(false);
  //   }
  // }


async function save(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (busy || uploading) return;

  setError("");

  const slug = form.slug.trim();

  if (!form.name.trim()) {
    setError("Product name is required");
    return;
  }

  if (!slug) {
    setError("Product slug is required");
    return;
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    setError("Slug must contain lowercase letters, numbers and hyphens");
    return;
  }

  if (!form.description.trim()) {
    setError("Product description is required");
    return;
  }

  if (!Number.isFinite(form.price) || form.price < 0) {
    setError("Enter a valid selling price");
    return;
  }

  if (!form.category) {
    setError("Please select a category");
    return;
  }

  if (
    form.originalPrice !== null &&
    (!Number.isFinite(form.originalPrice) ||
      form.originalPrice < form.price)
  ) {
    setError("Original price must be at least the selling price");
    return;
  }

  const specifications: Record<string, string> = {};

  for (const line of specText.split("\n")) {
    const index = line.indexOf(":");

    if (index > 0) {
      specifications[line.slice(0, index).trim()] =
        line.slice(index + 1).trim();
    }
  }

  const payload = {
    name: form.name.trim(),
    slug,
    description: form.description.trim(),
    shortDescription: form.shortDescription.trim(),
    price: Number(form.price),
    originalPrice:
      form.originalPrice === null
        ? null
        : Number(form.originalPrice),
    category: String(form.category),
    images: form.images,
    primaryImageIndex: form.primaryImageIndex,
    inStock: form.inStock,
    bestSeller: form.bestSeller,
    newArrival: form.newArrival,
    specifications,
  };

  console.log("Product update payload:", payload);

  setBusy(true);

  try {
    await request(
      p ? `/products/${p._id}` : "/products",
      {
        method: p ? "PUT" : "POST",
        body: JSON.stringify(payload),
      }
    );

    router.push("/admin/products");
    router.refresh();
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to save product"
    );
  } finally {
    setBusy(false);
  }
}

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    setError("");
    const body = new FormData();
    for (const f of Array.from(files)) body.append("images", f);
    try {
      const response = await fetch(API + "/media", {
        method: "POST",
        credentials: "include",
        body,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Upload failed");
      set("images", [...form.images, ...data.images].slice(0, 12));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }
  async function deleteImage(index: number) {
    const img = form.images[index];
    if (img.publicId) {
      try {
        await request("/media", {
          method: "DELETE",
          body: JSON.stringify({ publicId: img.publicId }),
        });
      } catch (e) {
        setError((e as Error).message);
        return;
      }
    }
    const updated = form.images.filter((_, i) => i !== index);
    setForm((f) => ({
      ...f,
      images: updated,
      primaryImageIndex: Math.max(
        0,
        Math.min(
          updated.length - 1,
          index < f.primaryImageIndex
            ? f.primaryImageIndex - 1
            : f.primaryImageIndex,
        ),
      ),
    }));
  }
  return (
    <form onSubmit={save} className="space-y-7 max-w-4xl">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="label">Product name *</label>
          <input
            required
            minLength={2}
            className="input"
            value={form.name}
            onChange={(e) => onName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="product-slug" className="label">
            SEO Slug *
          </label>

          <input
            id="product-slug"
            type="text"
            required
            minLength={2}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            className="input"
            value={form.slug}
            onChange={(e) => {
              const value = e.target.value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9-]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-/, "");

              setForm((prev) => ({
                ...prev,
                slug: value,
              }));
            }}
            placeholder="example-product-name"
          />

          <p className="mt-1 text-xs text-gray-500">
            Used in the product URL: /products/{form.slug}
          </p>
        </div>
      </div>
      <div>
        <label className="label">Short description</label>
        <input
          className="input"
          maxLength={500}
          value={form.shortDescription}
          onChange={(e) => set("shortDescription", e.target.value)}
        />
      </div>
      <div>
        <label className="label">Full description *</label>
        <textarea
          required
          rows={6}
          className="input"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </div>
      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label className="label">Selling price (₹) *</label>
          <input
            type="number"
            min="0"
            step="0.01"
            required
            className="input"
            value={form.price}
            onChange={(e) => set("price", Number(e.target.value))}
          />
        </div>
        <div>
          <label className="label">Original price (₹)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            className="input"
            value={form.originalPrice ?? ""}
            onChange={(e) =>
              set(
                "originalPrice",
                e.target.value ? Number(e.target.value) : null,
              )
            }
          />
        </div>
        <div>
          <label className="label">Category *</label>
          <select
            required
            className="input"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
          >
            <option value="">Select category</option>
            {cats.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-6 text-sm">
        {(
          [
            ["inStock", "Available"],
            ["bestSeller", "Best seller"],
            ["newArrival", "New arrival"],
          ] as const
        ).map(([key, label]) => (
          <label className="flex gap-2 items-center" key={key}>
            <input
              type="checkbox"
              checked={form[key]}
              onChange={(e) => set(key, e.target.checked)}
            />
            {label}
          </label>
        ))}
      </div>
      <div className="border p-6">
        <h3 className="font-black mb-3">Product images</h3>
        <p className="text-sm text-gray-500 mb-4">
          Upload JPEG, PNG or WebP (max 5 MB each). Select the main image.
          Requires Cloudinary credentials.
        </p>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={upload}
          disabled={uploading || form.images.length >= 12}
          className="text-sm mb-5"
        />
        {uploading && <p className="text-sm">Uploading images…</p>}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {form.images.map((img, i) => (
            <div key={img.publicId || i} className="border p-2">
              <div className="aspect-square relative bg-paper">
                <Image
                  src={img.url}
                  fill
                  alt={img.alt || "Uploaded product"}
                  sizes="150px"
                  className="object-cover"
                />
              </div>
              <label className="text-xs flex items-center gap-1 mt-2">
                <input
                  type="radio"
                  name="primary"
                  checked={form.primaryImageIndex === i}
                  onChange={() => set("primaryImageIndex", i)}
                />{" "}
                Primary
              </label>
              <input
                className="input !p-2 !text-xs mt-2"
                placeholder="Alt text"
                value={img.alt || ""}
                onChange={(e) =>
                  set(
                    "images",
                    form.images.map((x, k) =>
                      k === i ? { ...x, alt: e.target.value } : x,
                    ),
                  )
                }
              />
              <button
                type="button"
                className="text-brand text-xs font-bold mt-2"
                onClick={() => deleteImage(i)}
              >
                Remove image
              </button>
            </div>
          ))}
        </div>
      </div>
      <div>
        <label className="label">
          Specifications (one per line: Key: Value)
        </label>
        <textarea
          rows={5}
          className="input"
          value={specText}
          onChange={(e) => setSpecText(e.target.value)}
          placeholder={"Material: Cotton\nFit: Oversized"}
        />
      </div>
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <p className="font-semibold">Unable to save product</p>
          <p className="mt-1">{error}</p>
        </div>
      )}
      <button disabled={busy || uploading} className="btn-red w-full sm:w-auto">
        {busy ? "Saving…" : p ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
