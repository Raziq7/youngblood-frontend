"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ChevronRight } from "lucide-react";
import { formatPrice, products } from "@/lib/api";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import SizeGuide from "./SizeGuide";
import WhatsApp from "./WhatsApp";
export default function ProductDetail({ p }: { p: Product }) {
  const [active, setActive] = useState(p.primaryImageIndex || 0),
    [qty, setQty] = useState(1),
    [related, setRelated] = useState<Product[]>([]);
  const category = typeof p.category === "object" ? p.category : null;

  const installmentPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(p.price / 3);

  useEffect(() => {
    if (category)
      products("category=" + category.slug + "&limit=5")
        .then((d) =>
          setRelated(d.items.filter((i) => i._id !== p._id).slice(0, 4)),
        )
        .catch(() => {});
  }, [category?.slug, p._id]);
  const image = p.images[active]?.url;
  return (
    <>
      <div className="container-main pt-8 text-xs text-gray-500">
        <Link href="/">Home</Link> <ChevronRight size={12} className="inline" />{" "}
        <Link href="/shop">Shop</Link>{" "}
        <ChevronRight size={12} className="inline" /> {p.name}
      </div>
      <div className="container-main py-10 grid lg:grid-cols-2 gap-10 lg:gap-20">
        <section>
          <div className="relative aspect-[4/5] bg-paper">
            {image ? (
              <Image
                src={image}
                alt={p.images[active]?.alt || p.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                Product image coming soon
              </div>
            )}
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto">
            {p.images.map((img, i) => (
              <button
                key={img._id || i}
                onClick={() => setActive(i)}
                aria-label={"View product image " + (i + 1)}
                className={
                  "relative shrink-0 w-20 h-24 bg-paper border-2 " +
                  (active === i ? "border-brand" : "border-transparent")
                }
              >
                <Image
                  src={img.url}
                  alt={img.alt || p.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </section>
        <section className="pt-2">
          <p className="eyebrow mb-3">{category?.name || "Youngblood"}</p>
          <h1 className="text-4xl lg:text-6xl font-black tracking-[-.055em] leading-tight">
            {p.name}
          </h1>

          {/* Product Price */}
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-bold">{formatPrice(p.price)}</span>

            {p.originalPrice && p.originalPrice > p.price && (
              <s className="text-gray-400">{formatPrice(p.originalPrice)}</s>
            )}
          </div>

          {/* Installment Payment Information */}
          <div className="mt-4">
            <p className="text-sm md:text-base text-gray-600">
              or 3 installments of{" "}
              <span className="font-bold text-black">{installmentPrice}</span>
            </p>

            {/* Payment Provider Logos */}
            <div className="flex items-center gap-4 mt-3">
              <div className="relative w-[75px] h-[32px]">
                <Image
                  src="/payments/MintPay Leaf Logo.png"
                  alt="Mintpay"
                  fill
                  sizes="75px"
                  className="object-contain object-left"
                />
              </div>

              <div className="relative w-[75px] h-[32px]">
                <Image
                  src="/payments/KOKO_logo_transparent.png"
                  alt="KOKO"
                  fill
                  sizes="75px"
                  className="object-contain object-left"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 border-y py-4 flex items-center gap-2 text-sm">
            <span
              className={
                "h-2 w-2 rounded-full " +
                (p.inStock ? "bg-green-600" : "bg-red-500")
              }
            />
            {p.inStock ? "Available to order" : "Currently unavailable"}
          </div>
          <p className="text-gray-600 leading-8 mt-7 whitespace-pre-line">
            {p.description}
          </p>
          {/* Size Guide */}
          <div className="mt-8 flex items-center justify-between border-t pt-5">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Size information
            </span>

            <SizeGuide />
          </div>
          <div className="mt-8">
            <span className="label">Quantity</span>
            <div className="inline-flex items-center border">
              <button
                aria-label="Decrease quantity"
                className="px-4 py-3"
                onClick={() => setQty(Math.max(1, qty - 1))}
              >
                <Minus size={17} />
              </button>
              <span className="px-3 font-bold">{qty}</span>
              <button
                aria-label="Increase quantity"
                className="px-4 py-3"
                onClick={() => setQty(Math.min(99, qty + 1))}
              >
                <Plus size={17} />
              </button>
            </div>
          </div>
          <div className="mt-7 max-w-sm">
            {p.inStock ? (
              <WhatsApp product={p} quantity={qty} small />
            ) : (
              <button className="btn-red w-full" disabled>
                Out of stock
              </button>
            )}
          </div>
          <p className="text-gray-400 text-xs mt-4">
            You will complete your inquiry directly with our team on WhatsApp.
            No online payment is collected here.
          </p>
          {p.specifications && Object.keys(p.specifications).length > 0 && (
            <div className="mt-10">
              <h2 className="font-black uppercase tracking-wide mb-5">
                Product specifications
              </h2>
              {Object.entries(p.specifications).map(([key, val]) => (
                <div
                  key={key}
                  className="flex gap-5 justify-between border-b py-3 text-sm"
                >
                  <span className="text-gray-500">{key}</span>
                  <span className="font-medium text-right">{val}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      {related.length > 0 && (
        <section className="container-main pt-14">
          <h2 className="section-title mb-8">YOU MAY ALSO LIKE</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((x) => (
              <ProductCard product={x} key={x._id} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
