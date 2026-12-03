"use client";

import Link from "next/link";
import { useState } from "react";
import ProductVisual from "@/components/ProductVisual";
import { PinIcon, WhatsAppIcon } from "@/components/Icons";
import type { Category, Product } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

export default function ProductDetail({ product, category }: { product: Product; category: Category }) {
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [imgIdx, setImgIdx] = useState(0);
  const color = product.colors[colorIdx];
  const images = color.images ?? [];

  const message = [
    `أهلًا ${site.name}، عايزة أطلب المنتج ده:`,
    `• المنتج: ${product.name}`,
    `• الكود: ${product.code}`,
    `• اللون: ${color.name}`,
    `• المقاس: ${size}`,
    `• اللينك: ${site.url}/products/${product.slug}`,
  ].join("\n");

  return (
    <section className="container-x grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-3xl bg-cream">
          <ProductVisual
            key={`${colorIdx}-${imgIdx}`}
            shape={category.shape}
            pattern={product.pattern}
            color={color.hex}
            image={images[imgIdx]}
            alt={`${product.name} - ${color.name}`}
            priority
            className="aspect-square animate-[fade_.35s_ease]"
          />
          {product.badge && (
            <span className="absolute top-4 right-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">{product.badge}</span>
          )}
        </div>
        {/* thumbnails: باقي الألوان */}
        <div className="grid grid-cols-5 gap-3">
          {(images.length > 1 ? images : product.colors).map((item, i) => {
            const isImg = typeof item === "string";
            const selected = isImg ? i === imgIdx : i === colorIdx;
            return (
              <button
                key={i}
                onClick={() => (isImg ? setImgIdx(i) : (setColorIdx(i), setImgIdx(0)))}
                className={`overflow-hidden rounded-xl ring-2 transition ${selected ? "ring-accent" : "ring-transparent hover:ring-accent-light"}`}
                aria-label={isImg ? `صورة ${i + 1}` : (item as { name: string }).name}
              >
                <ProductVisual
                  shape={category.shape}
                  pattern={product.pattern}
                  color={isImg ? color.hex : (item as { hex: string }).hex}
                  image={isImg ? (item as string) : (item as { images?: string[] }).images?.[0]}
                  className="aspect-square"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Info */}
      <div className="space-y-7">
        <div>
          <p className="eyebrow">{category.name}</p>
          <h1 className="font-display text-3xl text-brand sm:text-4xl leading-snug">{product.name}</h1>
          <p className="mt-1 text-sm text-black/50">كود الموديل: <span dir="ltr">{product.code}</span></p>
          <p className="mt-5 leading-8 text-black/70">{product.description}</p>
        </div>

        <div>
          <p className="mb-3 font-bold text-brand">
            اللون: <span className="font-normal text-black/70">{color.name}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                onClick={() => { setColorIdx(i); setImgIdx(0); }}
                title={c.name}
                aria-label={c.name}
                className={`h-10 w-10 rounded-full ring-offset-2 transition ${i === colorIdx ? "ring-2 ring-accent" : "ring-1 ring-black/15 hover:ring-accent-light"}`}
                style={{ background: c.hex }}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 font-bold text-brand">المقاس</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-full border px-4 py-2 text-sm transition ${s === size ? "border-brand bg-brand text-white" : "border-black/15 hover:border-accent"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn btn-whatsapp flex-1 !py-4 text-lg">
            <WhatsAppIcon size={22} /> اطلبي على واتساب
          </a>
          <Link href="/where-to-buy" className="btn btn-outline flex-1 text-brand !py-4">
            <PinIcon /> أقرب تاجر ليكي
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-black/5">
          <h2 className="bg-cream px-5 py-3 font-bold text-brand">المواصفات</h2>
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-t border-black/5">
                <th className="w-1/3 px-5 py-3 text-right font-medium text-black/55">الألوان المتاحة</th>
                <td className="px-5 py-3">{product.colors.map((c) => c.name).join("، ")}</td>
              </tr>
              <tr className="border-t border-black/5">
                <th className="px-5 py-3 text-right font-medium text-black/55">المقاسات</th>
                <td className="px-5 py-3">{product.sizes.join(" / ")}</td>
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
          <Link href={`/contact?model=${product.code}#custom`} className="font-bold text-accent underline">من هنا</Link>.
        </div>
      </div>
    </section>
  );
}
