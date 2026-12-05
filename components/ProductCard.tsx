
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/api";
import WhatsApp from "./WhatsApp";

export default function ProductCard({
  product: p,
}: {
  product: Product;
}) {
  const img =
    p.images?.[p.primaryImageIndex]?.url ||
    p.images?.[0]?.url;

  // Calculate 3 equal installments dynamically
  const installment = p.price / 3;

  const installmentPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(installment);

  return (
    <article className="group min-w-0">
      <Link
        href={"/products/" + p.slug}
        className="relative block aspect-[4/5] overflow-hidden bg-paper"
      >
        {img ? (
          <Image
            src={img}
            alt={
              p.images?.[p.primaryImageIndex]?.alt || p.name
            }
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="product-image object-cover"
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400 font-black tracking-widest text-sm">
            YOUNGBLOOD
          </div>
        )}

        {p.originalPrice &&
          p.originalPrice > p.price && (
            <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-bold px-3 py-2">
              SALE
            </span>
          )}

        {!p.inStock && (
          <span className="absolute top-3 right-3 bg-ink text-white text-[10px] font-bold px-3 py-2">
            OUT OF STOCK
          </span>
        )}
      </Link>

      <div className="pt-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">
          {typeof p.category === "object" && p.category
            ? p.category.name
            : "Collection"}
        </p>

        <Link
          href={"/products/" + p.slug}
          className="font-bold text-sm md:text-base hover:text-brand line-clamp-1"
        >
          {p.name}
        </Link>

        {/* Product Price */}
        <p className="mt-1 text-sm font-bold">
          {formatPrice(p.price)}{" "}
          {p.originalPrice &&
            p.originalPrice > p.price && (
              <s className="font-normal text-gray-400 ml-1">
                {formatPrice(p.originalPrice)}
              </s>
            )}
        </p>

        {/* Installment Section */}
        <div className="mt-3">
          <p className="text-xs md:text-sm text-gray-600">
            or 3 installments of{" "}
            <span className="font-bold text-black">
              {installmentPrice}
            </span>
          </p>

          <div className="flex items-center gap-3 mt-2">
            <div className="relative w-[60px] h-[25px]">
              <Image
                src="/payments/MintPay Leaf Logo.png"
                alt="Mintpay"
                fill
                sizes="65px"
                className="object-contain object-left"
              />
            </div>

            <div className="relative w-[60px] h-[25px]">
              <Image
                src="/payments/KOKO_logo_transparent.png"
                alt="KOKO"
                fill
                sizes="65px"
                className="object-contain object-left"
              />
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-xs text-gray-500 line-clamp-2 mt-3 min-h-8">
          {p.shortDescription}
        </p>

        {/* Actions */}
        <div className="grid gap-2 mt-4">
          <Link
            className="btn-outline text-xs !py-2 text-center"
            href={"/products/" + p.slug}
          >
            View details
          </Link>

          {p.inStock && (
            <WhatsApp product={p} small />
          )}
        </div>
      </div>
    </article>
  );
}
