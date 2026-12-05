import Link from "next/link";
import ProductSection from "@/components/ProductSection";
import {
  ArrowUpRight,
  MoveRight,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f4f1ed] min-h-[510px] md:min-h-[650px] flex items-center">
        <div className="absolute right-[-20%] top-[-45%] w-[80vw] h-[80vw] max-w-[950px] max-h-[950px] rounded-full border-[110px] md:border-[180px] border-brand/10" />
        <div className="absolute right-[8%] top-[12%] bottom-[12%] w-[25%] bg-brand/5 rotate-12 hidden md:block" />
        <div className="container-main relative w-full py-20 md:py-28">
          <p className="eyebrow mb-5">Made for the fearless / Est. 2026</p>
          <h1 className="text-[clamp(60px,10vw,155px)] leading-[.82] font-black tracking-[-.09em] uppercase max-w-[1050px]">
            Born to
            <br />
            <span className="text-brand">stand out.</span>
          </h1>
          <p className="mt-8 mb-9 max-w-md text-base md:text-lg text-gray-600 leading-7">
            The everyday uniform for people who were never meant to blend in.
            Meet your next statement piece.
          </p>
          <Link
            href="/shop"
            className="btn-red uppercase tracking-wider text-xs"
          >
            Shop the collection <ArrowUpRight size={18} />
          </Link>
          <div className="mt-16 md:mt-24 flex gap-10 text-xs font-bold uppercase tracking-widest">
            <span>01 / Wear it loud</span>
            <span className="hidden sm:block">02 / Own your look</span>
          </div>
        </div>
        <span
          aria-hidden
          className="absolute right-5 bottom-0 text-[30vw] font-black leading-none text-brand/5 select-none"
        >
          YB
        </span>
      </section>
      <div className="bg-ink text-white overflow-hidden py-4">
        <p className="text-center text-xs md:text-sm tracking-[.22em] uppercase font-bold">
          Bold by design &nbsp; ✦ &nbsp; Unapologetically you &nbsp; ✦ &nbsp;
          Built to stand apart
        </p>
      </div>
      <ProductSection title="Best Sellers" filter="bestSeller=true" />
      <section className="container-main py-8">
        <div className="bg-brand px-7 py-14 md:px-16 md:py-20 text-white flex flex-col lg:flex-row lg:items-end justify-between gap-9">
          <div>
            <p className="uppercase font-bold tracking-[.2em] text-xs mb-5 text-white/80">
              The Youngblood way
            </p>
            <h2 className="font-black uppercase tracking-[-.06em] text-[clamp(40px,6vw,85px)] leading-[.95]">
              Your style.
              <br />
              Your rules.
            </h2>
            <p className="mt-5 text-white/85">
              Discover a collection that speaks before you do.
            </p>
          </div>
          <Link
            href="/shop"
            className="bg-white text-brand font-extrabold uppercase text-xs tracking-wider px-7 py-4 inline-flex items-center gap-3 self-start lg:self-auto"
          >
            Explore all products <MoveRight size={19} />
          </Link>
        </div>
      </section>
      <ProductSection title="Fresh Arrivals" filter="newArrival=true" />
      <section className="container-main grid md:grid-cols-2 gap-7 border-t py-14 mb-10">
        <div className="flex items-start gap-4">
          <ShieldCheck className="text-brand" size={27} />
          <div>
            <h3 className="uppercase font-black mb-2">Shop with confidence</h3>
            <p className="text-gray-500 text-sm">
              Browse the collection and get details directly from our team.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <MessageCircle className="text-brand" size={27} />
          <div>
            <h3 className="uppercase font-black mb-2">
              Direct WhatsApp ordering
            </h3>
            <p className="text-gray-500 text-sm">
              Simple conversations, real assistance, no online checkout.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
