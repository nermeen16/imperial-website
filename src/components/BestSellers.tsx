"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/data";
import { getCategory, getLine } from "@/lib/data";
import { formatPrice, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

// كارت «الأكثر طلبًا»: صورة كبيرة، دواير الألوان بتغيّر الصورة، وأزرار سريعة لما تقفي على الكارت
function BestSellerCard({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false); // لو الموديل ليه غلاف، بيظهر لحد ما تختاري لون
  const color = product.colors[i];
  const showCover = !!product.cover && !picked;
  const next = product.colors[(i + 1) % product.colors.length];
  const hoverImg = showCover ? color.images[0] : color.images[1] ?? (product.colors.length > 1 ? next.images[0] : undefined);
  const cat = getCategory(product.category);
  const line = getLine(product.line);
  const href = `/products/${product.slug}`;
  const msg = `أهلًا ${site.name}، عايزة أطلب ${product.name} (${product.nameEn ?? ""}) — اللون: ${color.name}\n${site.url}${href}`;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image key={showCover ? "cover" : color.name} src={showCover ? product.cover! : color.images[0]} alt={`${product.name} - ${color.name}`} fill sizes="(max-width:640px) 80vw, (max-width:1024px) 33vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-105" style={{ animation: "fade .4s" }} />
          {hoverImg && (
            <Image src={hoverImg} alt="" fill sizes="25vw" className="object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
          )}
        </Link>

        {/* quick view */}
        <Link href={href} aria-label="شوفي التفاصيل" title="شوفي التفاصيل"
          className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white hover:text-accent">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
        </Link>

        {/* badge circle */}
        {product.badge && (
          <span className="bg-gold-deep pointer-events-none absolute top-4 right-4 grid h-[4.25rem] w-[4.25rem] place-items-center rounded-full px-2 text-center text-[11px] leading-tight font-bold shadow-lg">
            {product.badge}
          </span>
        )}

        {/* hover actions */}
        <div className="absolute inset-x-0 bottom-4 flex translate-y-3 justify-center gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
          <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" aria-label={`اطلبي ${product.name} ${color.name} على واتساب`} title="اطلبي على واتساب"
            className="grid h-11 w-11 place-items-center rounded-lg bg-white/95 text-[#1faa53] shadow transition hover:bg-[#25d366] hover:text-white">
            <WhatsAppIcon size={20} />
          </a>
          <Link href={href} aria-label="التفاصيل والمواصفات" title="التفاصيل والمواصفات"
            className="grid h-11 w-11 place-items-center rounded-lg bg-white/95 text-ink shadow transition hover:bg-brand hover:text-white">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 7h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></svg>
          </Link>
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <h3 className="font-display text-lg leading-snug">
          <Link href={href} className={`transition-colors hover:text-accent ${i === 0 ? "text-brand" : "text-ink"}`}>{product.name}</Link>
          {product.nameEn && <span dir="ltr" className="ms-2 text-xs tracking-widest text-black/40">{product.nameEn}</span>}
        </h3>
        {site.showPrices && product.price ? (
          <p className="font-bold text-brand">{formatPrice(product.price)}</p>
        ) : (
          <p className="text-sm text-black/50">{line?.name} · {cat?.name}</p>
        )}
        <div className="flex items-center gap-2 pt-1">
          {product.colors.map((c, idx) => (
            <button key={c.name} onClick={() => { setI(idx); setPicked(true); }} aria-label={c.name} title={c.name} aria-pressed={!showCover && idx === i}
              className={`h-7 w-7 rounded-full ring-offset-2 transition ${!showCover && idx === i ? "ring-2 ring-accent" : "ring-1 ring-black/10 hover:ring-accent/60"}`}
              style={{ background: c.hex }} />
          ))}
          <span className="text-xs text-black/45">{showCover ? `${product.colors.length} ألوان` : color.name}</span>
        </div>
      </div>
    </article>
  );
}

export default function BestSellers({ products, title = "الأكثر طلبًا" }: { products: Product[]; title?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 32 : 300;
    el.scrollBy({ left: dir * -w, behavior: "smooth" }); // RTL: التالي = شمال
  };
  if (!products.length) return null;

  return (
    <section className="container-x pt-10 sm:pt-12">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow" dir="ltr" style={{ textAlign: "right" }}>Best Seller</p>
          <h2 className="section-title">{title}</h2>
        </div>
        <Link href="/products" className="text-sm font-bold text-brand hover:text-accent">كل المنتجات ←</Link>
      </div>
      <div className="relative">
        <ul ref={ref} className="no-scrollbar -mx-5 flex gap-8 overflow-x-auto scroll-smooth px-5 pb-2 [scroll-snap-type:x_mandatory]">
          {products.map((p) => (
            <li key={p.slug} className="w-[78%] shrink-0 [scroll-snap-align:start] sm:w-[calc((100%-64px)/3)] lg:w-[calc((100%-96px)/4)]">
              <BestSellerCard product={p} />
            </li>
          ))}
        </ul>
        {products.length > 4 && (
          <>
            <button onClick={() => move(-1)} aria-label="السابق" className="absolute top-[36%] right-2 hidden h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white sm:grid">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <button onClick={() => move(1)} aria-label="التالي" className="absolute top-[36%] left-2 hidden h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white sm:grid">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
