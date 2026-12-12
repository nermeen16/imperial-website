import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { getCategory, getLine } from "@/lib/data";
import { formatPrice, site } from "@/lib/site";
import PendingImage from "./PendingImage";

export default function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category);
  const line = getLine(product.line);
  const [first, second] = product.colors;
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
        {first ? (
          <>
            <Image src={product.cover ?? first.images[0]} alt={`${product.name} - ${first.name}`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
            {(product.cover || second) && <Image src={product.cover ? first.images[0] : second.images[0]} alt="" fill sizes="25vw" className="object-cover opacity-0 transition duration-700 group-hover:opacity-100" />}
          </>
        ) : (
          <PendingImage name={product.name} className="h-full w-full transition duration-500 group-hover:brightness-105" />
        )}
        {product.badge && <span className="bg-gold absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow">{product.badge}</span>}
      </div>
      <div className="mt-4 space-y-1.5">
        <p className="text-xs font-bold text-accent">{line?.name} · {cat?.name}</p>
        <h3 className="font-display text-lg text-brand transition-colors group-hover:text-accent">
          {product.name} {product.nameEn && <span dir="ltr" className="text-sm tracking-widest text-black/40">{product.nameEn}</span>}
        </h3>
        {site.showPrices && product.price && <p className="font-bold text-brand">{formatPrice(product.price)}</p>}
        <div className="flex h-5 items-center gap-1.5">
          {product.colors.length ? (
            <>
              {product.colors.map((c) => <span key={c.name} title={c.name} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />)}
              <span className="mr-1 text-xs text-black/50">{product.colors.length} ألوان</span>
            </>
          ) : (
            <span className="text-xs text-black/45">الألوان قريبًا</span>
          )}
        </div>
      </div>
    </Link>
  );
}
