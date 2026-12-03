import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "./ProductDetail";
import { getCategory, getLine, getProduct, products } from "@/lib/data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const cat = getCategory(product.category)!;
  const line = getLine(product.line)!;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const more = [...related, ...products.filter((p) => p.slug !== product.slug && !related.includes(p))].slice(0, 4);

  return (
    <>
      <div className="container-x py-5 text-sm text-black/50">
        <Link href="/" className="hover:text-accent">الرئيسية</Link> /{" "}
        <Link href="/products" className="hover:text-accent">المنتجات</Link> /{" "}
        <Link href={`/collections/${line.slug}`} className="hover:text-accent">{line.name}</Link> /{" "}
        <span className="text-brand">{product.name}</span>
      </div>
      <ProductDetail product={product} category={cat} line={line} />
      {more.length > 0 && <section className="container-x mt-20">
        <h2 className="section-title mb-8">موديلات ممكن تعجبك</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>}
    </>
  );
}
