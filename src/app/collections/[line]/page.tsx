import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AutoVideo from "@/components/AutoVideo";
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
  const winter = line.slug === "natalia";

  return (
    <>
      <section className={winter ? "bg-brand text-white" : "bg-cream"}>
        <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-[1fr_420px]">
          <div className="space-y-6">
            <span className={`inline-block rounded-full px-4 py-1.5 text-sm ${winter ? "bg-white/10" : "bg-white"}`}>{line.season}</span>
            <Image src={winter ? line.logoWhite : line.logo} alt={line.nameEn} width={500} height={150} className="h-20 w-auto sm:h-24" priority />
            <h1 className="font-display text-3xl leading-snug sm:text-4xl">كولكشن {line.name} — {winter ? "دفا وفخامة طول الشتا" : "خفة وراحة طول الصيف"}</h1>
            <p className={`max-w-xl text-lg leading-8 ${winter ? "text-white/75" : "text-black/65"}`}>{line.description}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#models" className="btn btn-accent">شوفي الموديلات</a>
              <Link href="/where-to-buy" className={`btn btn-outline ${winter ? "text-white" : "text-brand"}`}>أقرب تاجر</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10">
            <AutoVideo src={line.video} poster={winter ? "/videos/natalia-poster.jpg" : line.poster} label={`فيديو ${line.name}`} className="aspect-[4/5] h-full w-full object-cover" />
          </div>
        </div>
      </section>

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
