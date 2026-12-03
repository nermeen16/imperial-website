"use client";

import { useRef } from "react";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

// شريط منتجات بيتحرك يمين وشمال (زي Best Seller)
export default function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : 300;
    el.scrollBy({ left: dir * -w, behavior: "smooth" }); // RTL: التالي = شمال
  };
  return (
    <div className="relative">
      <div ref={ref} className="no-scrollbar -mx-5 overflow-x-auto scroll-smooth px-5 [scroll-snap-type:x_mandatory]">
        <ul className="flex gap-6 pb-2">
          {products.map((p) => (
            <li key={p.slug} className="w-[72%] shrink-0 [scroll-snap-align:start] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)]">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
      <button onClick={() => move(-1)} aria-label="السابق" className="absolute top-[38%] -right-3 hidden h-11 w-11 place-items-center rounded-full bg-white text-brand shadow-lg ring-1 ring-black/5 transition hover:bg-cream sm:grid">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
      </button>
      <button onClick={() => move(1)} aria-label="التالي" className="absolute top-[38%] -left-3 hidden h-11 w-11 place-items-center rounded-full bg-white text-brand shadow-lg ring-1 ring-black/5 transition hover:bg-cream sm:grid">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
    </div>
  );
}
