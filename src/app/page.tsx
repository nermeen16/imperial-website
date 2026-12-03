import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import ColorShowcase from "@/components/ColorShowcase";
import { categories, lines, products } from "@/lib/data";
import { site } from "@/lib/site";

export default function Home() {
  const featured = products.find((p) => p.featured) ?? products[0];

  return (
    <>
      {/* HERO */}
      <section className="bg-ivory-silk relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 60% at 85% 20%, #f3e6cc 0%, transparent 70%)" }} />
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="space-y-7">
            <Image src="/brand/imperial-logo.png" alt="Imperial" width={1378} height={184} className="h-auto w-72 sm:w-96" priority />
            <h1 className="font-display text-4xl leading-[1.4] text-brand sm:text-5xl lg:text-[3.4rem]">
              فخامة في كل تفصيلة
              <br />
              <span className="gold-text">لبيت العروسة</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-black/65">
              من 1983 وامبريال بتعمل كل اللي العروسة محتاجاه: كوفرتات، مفارش، ملايات، بطاطين ولحافات. اختاري موديلك ولونه،
              واطلبيه على الواتساب أو من أقرب تاجر ليكي.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/natalia" className="btn btn-primary">كولكشن الشتا 2027</Link>
              <Link href="/where-to-buy" className="btn btn-outline text-brand">أقرب تاجر ليكي</Link>
            </div>
            <div className="flex gap-10 border-t border-black/10 pt-6">
              {[
                ["1983", "سنة التأسيس"],
                ["2", "خطوط: شتوي وصيفي"],
                ["27", "محافظة"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-brand">{n}</p>
                  <p className="text-sm text-black/55">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
              <Image src="/collections/natalia-winter.webp" alt="ناتاليا — كولكشن الشتا، موديل دولي كحلي" fill priority sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block">
              <Image src="/products/dolly/lavender.webp" alt="دولي لافندر" width={320} height={400} className="h-auto w-full" />
            </div>
            <div className="absolute -top-5 -left-3 rounded-2xl bg-white px-5 py-3 shadow-lg">
              <p className="text-xs text-black/50">جديد</p>
              <p className="font-bold text-brand">شتا 2027</p>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="container-x scroll-mt-28 py-20">
        <div className="mb-12 text-center">
          <p className="eyebrow">كولكشنز 2027</p>
          <h2 className="section-title">خطّين.. لكل موسم فخامته</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {lines.map((l) => (
            <Link key={l.slug} href={`/collections/${l.slug}`} className="group relative block overflow-hidden rounded-[2rem] shadow-lg">
              <div className="relative aspect-[4/5]">
                <Image src={l.poster} alt={`كولكشن ${l.name}`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a3208]/90 via-[#4a3208]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 p-8 text-center">
                  <Image src={l.logoWhite} alt={l.nameEn} width={500} height={90} className="h-10 w-auto sm:h-12" />
                  <span className="rounded-full border border-white/40 px-4 py-1 text-sm text-white">{l.season}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* VIDEOS */}
      <section className="bg-gold-deep py-20">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold text-accent-light">شوفي بنفسك</p>
            <h2 className="font-display text-3xl sm:text-4xl">من كولكشن 2027</h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
            {lines.map((l) => (
              <figure key={l.slug} className="space-y-4">
                <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/20">
                  <AutoVideo src={l.video} poster={l.slug === "natalia" ? "/videos/natalia-poster.jpg" : "/videos/imperial-poster.jpg"} label={`فيديو ${l.name}`} className="aspect-[4/5] w-full object-cover" />
                </div>
                <figcaption className="flex items-center justify-between gap-3">
                  <Image src={l.logoWhite} alt={l.nameEn} width={400} height={70} className="h-6 w-auto" />
                  <Link href={`/collections/${l.slug}`} className="text-sm font-bold text-white/90 hover:underline">{l.season} ←</Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MODEL */}
      <section className="py-20">
        <div className="container-x">
          <ColorShowcase product={featured} />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow">كل اللي العروسة محتاجاه</p>
          <h2 className="section-title">أقسام امبريال</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <Link key={c.slug} href={`/products?category=${c.slug}`} className="group rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-md">
                <span className="bg-gold mx-auto mb-4 block h-1 w-8 rounded" />
                <h3 className="font-display text-lg text-brand group-hover:text-accent">{c.name}</h3>
                <p className="mt-2 text-xs leading-5 text-black/50">{c.description}</p>
                <p className="mt-3 text-xs font-bold text-accent">{count ? `${count} موديل` : "قريبًا"}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="eyebrow">بسيطة جدًا</p>
            <h2 className="section-title">إزاي تطلبي من امبريال؟</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["1", "اختاري الموديل واللون", "تصفحي الكولكشنز وشوفي كل الألوان والمواصفات."],
              ["2", "اطلبي على الواتساب", "زرار واحد بيبعت لنا اسم الموديل واللون اللي اخترتيه."],
              ["3", "استلمي من أقرب تاجر", "هنوصلك بأقرب تاجر امبريال ليكي تشوفي وتستلمي منه."],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-3xl border border-accent/20 bg-white p-8 shadow-sm">
                <span className="bg-gold grid h-12 w-12 place-items-center rounded-full font-display text-xl text-white">{n}</span>
                <h3 className="mt-5 font-display text-xl text-brand">{t}</h3>
                <p className="mt-2 leading-7 text-black/60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM + TRADERS */}
      <section className="container-x grid gap-6 pt-20 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-cream p-10">
          <p className="eyebrow">تصميم خاص</p>
          <h2 className="mt-2 font-display text-3xl leading-snug text-brand">عندك موديل في دماغك؟<br />احنا نعملهولك</h2>
          <p className="mt-4 max-w-md leading-7 text-black/65">
            ابعتي صورة الموديل اللي عاجبك واسم التاجر اللي عرفتينا منه، وهنجهزه ونبلغ التاجر بالسعر والميعاد عشان يتواصل معاكي.
          </p>
          <Link href="/contact#custom" className="btn btn-accent mt-7">اطلبي تصميمك الخاص</Link>
        </div>
        <div className="rounded-3xl bg-accent-light/60 p-10">
          <p className="eyebrow">للتجار</p>
          <h2 className="mt-2 font-display text-3xl leading-snug text-brand">عايز تبقى تاجر معتمد<br />لـ{site.name}؟</h2>
          <p className="mt-4 max-w-md leading-7 text-black/65">
            أسعار جملة، كولكشنز ناتاليا وامبريال كاملة، وعملاء بيوصلولك من الموقع على طول.
          </p>
          <Link href="/traders" className="btn btn-primary mt-7">اعرف أكتر وسجّل</Link>
        </div>
      </section>
    </>
  );
}
