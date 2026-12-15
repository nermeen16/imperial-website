"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const icon = {
  bride: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  trader: <><path d="M4 10h16l-1-5H5z" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>,
  custom: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>,
};

export type Audience = { key: keyof typeof icon; tab: string; title: string; text: string; stat: string; cta: string; href: string; image?: string };

// تبويبات + 3 كروت، الكارت النشط في النص بالدهبي
export default function AudienceCards({ items }: { items: Audience[] }) {
  const [a, setA] = useState(0);
  const order = [(a + items.length - 1) % items.length, a, (a + 1) % items.length];

  const Icon = ({ k, className }: { k: keyof typeof icon; className?: string }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>{icon[k]}</svg>
  );

  return (
    <>
      <div className="mt-8 flex justify-center">
        <div className="flex gap-1 rounded-full border border-black/5 bg-white p-1 shadow-sm" role="tablist">
          {items.map((it, i) => (
            <button
              key={it.key}
              role="tab"
              aria-selected={a === i}
              onClick={() => setA(i)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${a === i ? "bg-gold text-white shadow" : "text-black/55 hover:text-brand"}`}
            >
              <Icon k={it.key} /> {it.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid items-center gap-5 md:grid-cols-[1fr_1.15fr_1fr]">
        {order.map((idx, pos) => {
          const it = items[idx];
          const active = pos === 1;
          return active ? (
            <div key={it.key} className="soft-card order-first p-1.5 md:order-none" style={{ animation: "fade .35s" }}>
              <div className={`hero-gold relative overflow-hidden rounded-[1.2rem] p-6 sm:p-7 ${it.image ? "flex min-h-[320px] flex-col justify-end sm:min-h-[340px]" : ""}`}>
                {it.image ? (<>
                  <Image src={it.image} alt="" aria-hidden fill sizes="(max-width:768px) 100vw, 40vw" className="object-cover object-[20%_center]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3a2706]/90 via-[#3a2706]/40 to-transparent" />
                </>) : <div className="grid-faint pointer-events-none absolute inset-0 opacity-60" />}
                <span className={`relative grid h-11 w-11 place-items-center rounded-full bg-white/20 ring-1 ring-white/40 ${it.image ? "backdrop-blur" : ""}`}><Icon k={it.key} /></span>
                <h3 className="relative mt-5 font-display text-2xl">{it.title}</h3>
                <p className="relative mt-2 text-sm leading-7 text-white/90">{it.text}</p>
              </div>
              <div className="flex items-center justify-between px-3 py-3 text-xs">
                <span className="font-bold text-black/55">{it.stat}</span>
                <Link href={it.href} className="btn btn-dark !px-3.5 !py-1.5 text-xs">{it.cta} ←</Link>
              </div>
            </div>
          ) : (
            <button key={it.key} onClick={() => setA(idx)} className="soft-card hidden scale-95 p-6 text-start opacity-60 transition hover:opacity-90 md:block">
              <span className="bg-gold grid h-10 w-10 place-items-center rounded-full text-white"><Icon k={it.key} /></span>
              <h3 className="mt-5 font-display text-xl text-ink">{it.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-7 text-black/50">{it.text}</p>
              <p className="mt-4 border-t border-black/5 pt-3 text-xs font-bold text-black/45">{it.stat}</p>
            </button>
          );
        })}
      </div>
    </>
  );
}
