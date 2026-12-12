"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PinIcon, WhatsAppIcon } from "@/components/Icons";
import type { Category, Line, Product } from "@/lib/data";
import { formatPrice, site, whatsappLink } from "@/lib/site";
import PendingImage from "@/components/PendingImage";

export default function ProductDetail({ product, category, line }: { product: Product; category: Category; line: Line }) {
  // لو الموديل ليه صورة غلاف: بتظهر الأول (colorIdx = -1) لحد ما تختاري لون
  const [colorIdx, setColorIdx] = useState(product.cover && product.colors.length ? -1 : 0);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(product.sizes?.[0] ?? "");
  const showCover = colorIdx < 0;
  const color = product.colors[Math.max(colorIdx, 0)];
  const picked = showCover ? undefined : color;
  const image = showCover ? product.cover : color ? color.images[imgIdx] ?? color.images[0] : undefined;
  const full = product.nameEn ? `${product.name} (${product.nameEn})` : product.name;

  const message = [
    `أهلًا ${site.name}، عايزة أطلب:`,
    `• الموديل: ${full}`,
    `• الكولكشن: ${line.name} — ${line.season}`,
    picked && `• اللون: ${picked.name}`,
    size && `• المقاس: ${size}`,
    `• اللينك: ${site.url}/products/${product.slug}`,
  ].filter(Boolean).join("\n");

  const pickColor = (i: number) => { setColorIdx(i); setImgIdx(0); };

  return (
    <section className="container-x grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
        {!color || !image ? (
          <PendingImage name={product.name} className="aspect-[4/5] rounded-3xl" />
        ) : (<>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream">
          <Image key={image} src={image} alt={picked ? `${product.name} - ${picked.name}` : product.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="animate-[fade_.4s_ease] object-cover" />
          {product.badge && <span className="bg-gold absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-bold text-white">{product.badge}</span>}
        </div>
        {picked && picked.images.length > 1 && (
          <div className="flex gap-3">
            {picked.images.map((src, i) => (
              <button key={src} onClick={() => setImgIdx(i)} className={`relative aspect-[4/5] w-20 overflow-hidden rounded-xl ring-2 ${i === imgIdx ? "ring-accent" : "ring-transparent"}`} aria-label={`صورة ${i + 1}`}>
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
        <div>
          <p className="mb-2 text-sm font-bold text-brand">كل الألوان</p>
          <div className="grid grid-cols-5 gap-3">
            {product.colors.map((c, i) => (
              <button key={c.name} onClick={() => pickColor(i)} className={`group relative aspect-[4/5] overflow-hidden rounded-xl ring-2 transition ${i === colorIdx ? "ring-accent" : "ring-transparent hover:ring-accent-light"}`} aria-label={c.name}>
                <Image src={c.images[0]} alt={c.name} fill sizes="120px" className="object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-black/45 py-1 text-[11px] text-white">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
        </>)}
      </div>

      {/* Info */}
      <div className="space-y-7">
        <div>
          <Link href={`/collections/${line.slug}`} className="inline-flex items-center gap-3">
            <Image src={line.logo} alt={line.nameEn} width={200} height={60} className="h-9 w-auto" />
            <span className="rounded-full bg-cream px-3 py-1 text-xs text-black/60">{line.season}</span>
          </Link>
          <h1 className="mt-4 font-display text-3xl leading-snug text-brand sm:text-4xl">
            {product.name} {product.nameEn && <span dir="ltr" className="gold-text tracking-widest">{product.nameEn}</span>}
          </h1>
          {site.showPrices && product.price && <p className="mt-2 text-2xl font-bold text-brand">{formatPrice(product.price)}</p>}
          <p className="mt-1 text-sm text-black/50">{category.name}</p>
          <p className="mt-5 leading-8 text-black/70">{product.description}</p>
        </div>

        {color && <div>
          <p className="mb-3 font-bold text-brand">اللون: <span className="font-normal text-black/70">{picked ? picked.name : `اختاري من ${product.colors.length} ألوان`}</span></p>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((c, i) => (
              <button key={c.name} onClick={() => pickColor(i)} title={c.name} aria-label={c.name}
                className={`h-10 w-10 rounded-full ring-offset-2 transition ${i === colorIdx ? "ring-2 ring-accent" : "ring-1 ring-black/15 hover:ring-accent-light"}`}
                style={{ background: c.hex }} />
            ))}
          </div>
        </div>}

        {!!product.sizes?.length && (
          <div>
            <p className="mb-3 font-bold text-brand">المقاس</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`rounded-full border px-4 py-2 text-sm transition ${s === size ? "border-brand bg-brand text-white" : "border-black/15 hover:border-accent"}`}>{s}</button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn btn-whatsapp flex-1 !py-4 text-lg">
            <WhatsAppIcon size={22} /> اطلبي على واتساب
          </a>
          <Link href="/where-to-buy" className="btn btn-outline flex-1 !py-4 text-brand"><PinIcon /> أقرب تاجر ليكي</Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/5">
          <h2 className="bg-cream px-5 py-3 font-bold text-brand">المواصفات</h2>
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-t border-black/5">
                <th className="w-1/3 px-5 py-3 text-right font-medium text-black/55">الألوان المتاحة</th>
                <td className="px-5 py-3">{product.colors.length ? product.colors.map((c) => c.name).join("، ") : "بتنزل قريب"}</td>
              </tr>
              <tr className="border-t border-black/5">
                <th className="px-5 py-3 text-right font-medium text-black/55">المقاسات</th>
                <td className="px-5 py-3">{product.sizes?.length ? product.sizes.join(" / ") : "اسألي التاجر أو كلمينا واتساب"}</td>
              </tr>
              {product.specs.map((s) => (
                <tr key={s.label} className="border-t border-black/5">
                  <th className="px-5 py-3 text-right font-medium text-black/55">{s.label}</th>
                  <td className="px-5 py-3">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl bg-accent-light/50 p-5 text-sm leading-7">
          <b className="text-brand">عايزة الموديل ده بلون أو مقاس مختلف؟</b> تقدري تطلبي تعديل خاص{" "}
          <Link href={`/contact?model=${encodeURIComponent(full)}#custom`} className="font-bold text-accent underline">من هنا</Link>.
        </div>
      </div>
    </section>
  );
}
