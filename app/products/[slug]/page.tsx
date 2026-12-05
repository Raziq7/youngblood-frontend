import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { product } from "@/lib/api";
import ProductDetail from "@/components/ProductDetail";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const p = await product(slug, true);
    const url = "/products/" + p.slug;
    return {
      title: p.name,
      description: p.shortDescription || p.description.slice(0, 155),
      alternates: { canonical: url },
      openGraph: {
        title: p.name,
        description: p.shortDescription || p.description.slice(0, 155),
        url,
        images: p.images.map((i) => ({ url: i.url, alt: i.alt || p.name })),
      },
    };
  } catch {
    return { title: "Product not found" };
  }
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let p;
  try {
    p = await product(slug, true);
  } catch {
    notFound();
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const structured = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images.map((i) => i.url),
    sku: p._id,
    offers: {
      "@type": "Offer",
      url: site + "/products/" + p.slug,
      priceCurrency: "INR",
      price: p.price,
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replace(/</g, "\u003c"),
        }}
      />
      <ProductDetail p={p} />
    </main>
  );
}
