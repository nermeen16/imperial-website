"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

// عرض موديل بكل ألوانه — بيستخدم في الصفحة الرئيسية
export default function ColorShowcase({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const color = product.colors[i];
  const msg = `أهلًا ${site.name}، عايزة أطلب ${product.name} (${product.nameEn ?? ""}) — اللون: ${color.name}\n${site.url}/products/${product.slug}`;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
        {product.colors.map((c, idx) => (
          <Image
            key={c.name}
            src={c.images[0]}
            alt={`${product.name} - ${c.name}`}
            fill
            sizes="(max-width:1024px) 100vw, 50vw"
            className={`object-cover transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="space-y-6">
        <p className="eyebrow">موديل الموسم · كولكشن ناتاليا 2027</p>
        <h2 className="font-display text-4xl leading-snug text-brand sm:text-5xl">
          {product.name} <span dir="ltr" className="gold-text tracking-widest">{product.nameEn}</span>
        </h2>
        <p className="max-w-lg leading-8 text-black/65">{product.description}</p>
        <div>
          <p className="mb-3 font-bold text-brand">اختاري اللون: <span className="font-normal text-black/60">{color.name}</span></p>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                onClick={() => setI(idx)}
                onMouseEnter={() => setI(idx)}
                aria-label={c.name}
                title={c.name}
                className={`h-11 w-11 rounded-full ring-offset-2 transition ${idx === i ? "ring-2 ring-accent scale-110" : "ring-1 ring-black/15"}`}
                style={{ background: c.hex }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn btn-whatsapp"><WhatsAppIcon /> اطلبي على واتساب</a>
          <Link href={`/products/${product.slug}`} className="btn btn-outline text-brand">التفاصيل والمواصفات</Link>
        </div>
      </div>
    </div>
  );
}
