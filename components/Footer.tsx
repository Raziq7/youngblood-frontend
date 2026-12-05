import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white mt-20">
      <div className="container-main grid md:grid-cols-3 gap-12 py-16">
        <div>
          <div className="inline-block p-3 mb-6">
            <Image
              src="/brand/youngblood.png"
              alt="Youngblood"
              width={170}
              height={44}
            />
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-7">
            Bold essentials. Fearless expression. Made for the ones who choose
            their own path.
          </p>
        </div>
        <div>
          <h3 className="uppercase tracking-widest font-bold text-xs mb-6">
            Explore
          </h3>
          <div className="flex flex-col gap-3 text-gray-300 text-sm">
            <Link href="/">Home</Link>
            <Link href="/shop">All products</Link>
            <Link href="/shop?newArrival=true">New arrivals</Link>
            <Link href="/shop?bestSeller=true">Best sellers</Link>
          </div>
        </div>
        <div>
          <h3 className="uppercase tracking-widest font-bold text-xs mb-6">
            Get in touch
          </h3>
          <p className="text-gray-400 text-sm leading-7">
            Questions about sizing, availability or placing an order? Message us
            on WhatsApp.
          </p>
          <p className="text-gray-500 text-xs mt-5">
            Social and email links can be added in brand settings.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 container-main text-xs text-gray-400 flex justify-between">
        <span>
          © {new Date().getFullYear()} Youngblood. All rights reserved.
        </span>
        <span>Built for bold moves.</span>
      </div>
    </footer>
  );
}
