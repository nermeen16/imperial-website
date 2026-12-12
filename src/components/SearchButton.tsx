"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getCategory, getLine, products } from "@/lib/data";

// توحيد الحروف العربية عشان البحث يلاقي "اكاسيا" و"أكاسيا" زي بعض
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

const index = products.map((p) => ({
  p,
  text: norm([p.name, p.nameEn ?? "", getCategory(p.category)?.name ?? "", getLine(p.line)?.name ?? "", ...p.colors.map((c) => c.name)].join(" ")),
}));

export default function SearchButton({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.current?.focus(), 50);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index.filter((x) => words.every((w) => x.text.includes(w))).map((x) => x.p).slice(0, 12);
  }, [q]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="ابحثي عن موديل"
        className={`grid h-10 w-10 place-items-center rounded-full transition ${light ? "bg-white/20 text-white ring-1 ring-white/40 hover:bg-white/30" : "bg-brand text-white hover:bg-accent"}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      </button>

      {open && createPortal(
        <div className="fixed inset-0 z-[60] flex flex-col bg-white" role="dialog" aria-label="البحث">
          <div className="container-x flex items-center gap-3 border-b border-black/5 py-3">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-cream px-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-black/40" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ابحثي باسم الموديل أو النوع أو اللون…"
                className="w-full bg-transparent py-3 text-base outline-none"
                type="text"
                inputMode="search"
                enterKeyHint="search"
              />
            </div>
            <button onClick={() => setOpen(false)} aria-label="إغلاق" className="grid h-10 w-10 place-items-center rounded-full text-brand hover:bg-cream">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="container-x flex-1 overflow-y-auto py-4">
            {!q.trim() ? (
              <div className="flex flex-wrap gap-2">
                {["دفاية", "لحاف", "مفرش", "ناتاليا", "دوللي", "بينك"].map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="rounded-full border border-black/10 px-4 py-2 text-sm text-brand hover:border-accent">{s}</button>
                ))}
              </div>
            ) : results.length ? (
              <ul className="divide-y divide-black/5">
                {results.map((p) => {
                  const img = p.cover ?? p.colors[0]?.images[0];
                  return (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`} className="flex items-center gap-4 py-3 hover:bg-cream/60">
                        <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-cream">
                          {img && <Image src={img} alt="" fill sizes="56px" className="object-cover" />}
                        </span>
                        <span>
                          <span className="block font-display text-brand">{p.name}</span>
                          <span className="text-xs text-black/50">{getLine(p.line)?.name} · {getCategory(p.category)?.name}{p.colors.length > 1 ? ` · ${p.colors.length} ألوان` : p.colors.length ? " · لون واحد" : ""}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-10 text-center text-black/50">مفيش موديل بالاسم ده. جربي كلمة تانية، أو <Link href="/products" className="font-bold text-brand underline">شوفي كل المنتجات</Link>.</p>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
