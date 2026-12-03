"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/data";

export default function ProductsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = params.get("category") ?? "all";
  const [q, setQ] = useState("");

  const setCategory = (slug: string) => {
    const sp = new URLSearchParams(params);
    if (slug === "all") sp.delete("category");
    else sp.set("category", slug);
    router.replace(`${pathname}${sp.toString() ? `?${sp}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim();
    return products.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        (!term || p.name.includes(term) || p.code.toLowerCase().includes(term.toLowerCase()) || p.colors.some((c) => c.name.includes(term)))
    );
  }, [active, q]);

  const chips = [{ slug: "all", name: "الكل" }, ...categories];

  return (
    <section className="container-x py-10">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCategory(c.slug)}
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
          placeholder="ابحثي باسم المنتج أو الكود أو اللون…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <p className="mb-6 text-sm text-black/50">{list.length} منتج</p>
      {list.length ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : (
        <div className="rounded-2xl bg-cream py-20 text-center text-black/60">مفيش منتجات مطابقة للبحث.</div>
      )}
    </section>
  );
}
