import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/Icons";
import { getLine, lines, products } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

type Params = { params: Promise<{ line: string }> };

export function generateStaticParams() {
  return lines.map((l) => ({ line: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = getLine((await params).line);
  return l ? { title: `${l.name} — ${l.season}`, description: l.description } : {};
}

export default async function CollectionPage({ params }: Params) {
  const line = getLine((await params).line);
  if (!line) notFound();
  const items = products.filter((p) => p.line === line.slug);
  const other = lines.find((l) => l.slug !== line.slug)!;

  return (
    <>
      {(
        // غلاف الكولكشن: تصميم جاهز (ناتاليا شتا / امبريال صيف)
        <section className="container-x pt-4 sm:pt-6">
          <h1 className="sr-only">كولكشن {line.name} — {line.season}</h1>
          <Image src={`/banners/${line.slug}-cover.webp`} alt={`كولكشن ${line.name} — ${line.season}`} width={1600} height={2000} priority unoptimized className="mx-auto h-auto w-full max-w-[560px] rounded-3xl shadow-lg" />
        </section>
      )}

      <section id="models" className="container-x scroll-mt-28 py-16">
        <h2 className="section-title mb-8">موديلات {line.name}</h2>
        {items.length ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        ) : (
          <div className="rounded-3xl bg-cream px-6 py-16 text-center">
            <p className="font-display text-2xl text-brand">موديلات {line.season} بتنزل قريب</p>
            <p className="mx-auto mt-3 max-w-md leading-7 text-black/60">عايزة تعرفي الموديلات أول ما تنزل؟ ابعتيلنا على الواتساب وهنبعتلك الكتالوج.</p>
            <a href={whatsappLink(`أهلًا ${site.name}، عايزة أشوف موديلات ${line.name} (${line.season}) أول ما تنزل`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-6">
              <WhatsAppIcon /> ابعتيلي الكتالوج
            </a>
          </div>
        )}
      </section>

      <section className="container-x">
        <Link href={`/collections/${other.slug}`} className="group flex flex-col items-center justify-between gap-4 rounded-3xl bg-accent-light/50 p-8 sm:flex-row">
          <div>
            <p className="eyebrow">شوفي كمان</p>
            <p className="font-display text-2xl text-brand">كولكشن {other.name} — {other.season}</p>
          </div>
          <span className="btn btn-primary">اكتشفي {other.name} ←</span>
        </Link>
      </section>
    </>
  );
}
