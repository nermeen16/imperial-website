"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../Icons";

// كارت واحد في النص: الموديل بكل ألوانه وزرار الطلب
export default function ColorCard({ product, lineName }: { product: Product; lineName: string }) {
  const [i, setI] = useState(0);
  const c = product.colors[i];
  const msg = `أهلًا ${site.name}، عايزة أطلب ${product.name} (${product.nameEn ?? ""}) — اللون: ${c.name}\n${site.url}/products/${product.slug}`;

  return (
    <div className="relative mt-12">
      {/* guide lines across the page */}
      <div className="pointer-events-none absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-16 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />

      <div className="soft-card relative mx-auto max-w-xl p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-accent-light">
            <Image src={product.colors[0].images[0]} alt="" fill sizes="44px" className="object-cover" />
          </span>
          <div className="flex-1">
            <p className="font-bold">{product.name}</p>
            <p className="text-xs text-black/45">{lineName} · {product.nameEn}</p>
          </div>
          <div className="text-left">
            <p className="font-display text-xl text-brand">{product.colors.length} ألوان</p>
            <p className="text-[11px] text-black/40">اختاري لونك</p>
          </div>
        </div>

        <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl bg-cream">
          {product.colors.map((col, idx) => (
            <Image key={col.name} src={col.images[0]} alt={`${product.name} ${col.name}`} fill sizes="(max-width:640px) 92vw, 560px"
              className={`object-cover object-[60%_40%] transition-opacity duration-500 ${idx === i ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
          <div className="flex items-center gap-2 rounded-xl border border-black/8 px-3 py-2.5">
            <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
            <span className="text-black/45">اللون:</span><b>{c.name}</b>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-black/8 px-3 py-2.5">
            <span className="text-black/45">الخامة:</span><b>قطيفة</b>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {product.colors.map((col, idx) => (
            <button key={col.name} onClick={() => setI(idx)} aria-label={col.name} title={col.name}
              className={`h-9 w-9 rounded-full ring-offset-2 transition ${idx === i ? "ring-2 ring-accent scale-110" : "ring-1 ring-black/15"}`}
              style={{ background: col.hex }} />
          ))}
          <Link href={`/products/${product.slug}`} className="ms-auto self-center text-xs font-bold text-accent hover:underline">المواصفات ←</Link>
        </div>

        <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn btn-accent mt-5 w-full"><WhatsAppIcon /> اطلبي اللون ده على واتساب</a>
      </div>
    </div>
  );
}
