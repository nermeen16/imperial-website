import Link from "next/link";
import type { Product } from "@/lib/data";
import { getCategory } from "@/lib/data";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  const first = product.colors[0];
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-cream">
        <ProductVisual
          shape={cat?.shape ?? "bed"}
          pattern={product.pattern}
          color={first.hex}
          image={first.images?.[0]}
          alt={product.name}
          className="aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 right-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">{product.badge}</span>
        )}
      </div>
      <div className="mt-4 space-y-1.5">
        <p className="text-xs text-accent font-bold">{cat?.name} · {product.code}</p>
        <h3 className="font-display text-lg text-brand group-hover:text-accent transition-colors">{product.name}</h3>
        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.slice(0, 5).map((c) => (
            <span key={c.name} title={c.name} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
          ))}
          <span className="mr-1 text-xs text-black/50">{product.colors.length} ألوان</span>
        </div>
      </div>
    </Link>
  );
}
