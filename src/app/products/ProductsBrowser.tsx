"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, lines, products } from "@/lib/data";

export default function ProductsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("category") ?? "all";
  const line = params.get("line") ?? "all";
  const [q, setQ] = useState("");

  const setParam = (key: string, slug: string) => {
    const sp = new URLSearchParams(params);
    if (slug === "all") sp.delete(key);
    else sp.set(key, slug);
    router.replace(`${pathname}${sp.toString() ? `?${sp}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (line === "all" || p.line === line) &&
        (!term || p.name.includes(term) || (p.nameEn ?? "").toLowerCase().includes(term.toLowerCase()) || p.colors.some((c) => c.name.includes(term)))
    );
  }, [active, line, q]);

  const chips = [{ slug: "all", name: "الكل" }, ...categories];

  return (
    <section className="container-x py-10">
      <div className="mb-5 inline-flex rounded-full bg-cream p-1">
        {[{ slug: "all", name: "كل الكولكشنز" }, ...lines.map((l) => ({ slug: l.slug, name: `${l.name} · ${l.slug === "natalia" ? "شتوي" : "صيفي"}` }))].map((l) => (
          <button
            key={l.slug}
            onClick={() => setParam("line", l.slug)}
            className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition sm:px-5 sm:text-sm ${line === l.slug ? "bg-brand text-white shadow" : "text-brand hover:text-accent"}`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.slug}
              onClick={() => setParam("category", c.slug)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === c.slug ? "bg-brand text-white" : "bg-cream text-brand hover:bg-accent-light"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <input
          className="field lg:max-w-xs"
          placeholder="ابحثي باسم الموديل أو اللون…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <p className="mb-6 text-sm text-black/50">{list.length} منتج</p>
      {list.length ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : (
        <div className="rounded-2xl bg-cream px-6 py-20 text-center text-black/60">
          <p className="font-display text-xl text-brand">موديلات القسم ده بتنزل قريب</p>
          <p className="mt-2">جربي قسم تاني، أو كلمينا على الواتساب نبعتلك الكتالوج.</p>
        </div>
      )}
    </section>
  );
}
