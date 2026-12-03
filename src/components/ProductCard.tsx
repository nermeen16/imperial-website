import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { getCategory, getLine } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  const line = getLine(product.line);
  const first = product.colors[0];
  const second = product.colors[1];
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
        <Image src={first.images[0]} alt={`${product.name} - ${first.name}`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
        {second && (
          <Image src={second.images[0]} alt="" fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover opacity-0 transition duration-700 group-hover:opacity-100" />
        )}
        {product.badge && (
          <span className="bg-gold absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow">{product.badge}</span>
        )}
      </div>
      <div className="mt-4 space-y-1.5">
        <p className="text-xs font-bold text-accent">{line?.name} · {cat?.name}</p>
        <h3 className="font-display text-xl text-brand transition-colors group-hover:text-accent">
          {product.name} <span dir="ltr" className="text-sm tracking-widest text-black/40">{product.nameEn}</span>
        </h3>
        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.map((c) => (
            <span key={c.name} title={c.name} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
          ))}
          <span className="mr-1 text-xs text-black/50">{product.colors.length} ألوان</span>
        </div>
      </div>
    </Link>
  );
}
