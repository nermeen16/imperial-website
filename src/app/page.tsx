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
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 60% at 85% 20%, #f3e6cc 0%, transparent 70%)" }} />
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="space-y-7">
            <Image src="/brand/imperial-logo.png" alt="Imperial" width={869} height={200} className="h-auto w-64 sm:w-80" priority />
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
        <div className="grid gap-8 lg:grid-cols-2">
          {lines.map((l) => (
            <Link key={l.slug} href={`/collections/${l.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-brand text-white sm:grid-cols-[1fr_1.1fr] lg:grid-cols-1 xl:grid-cols-[1fr_1.1fr]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <AutoVideo src={l.video} poster={l.slug === "imperial" ? l.poster : "/videos/natalia-poster.jpg"} label={`فيديو كولكشن ${l.name}`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center gap-4 p-8">
                <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs">{l.season}</span>
                <Image src={l.logoWhite} alt={l.nameEn} width={300} height={90} className="h-12 w-auto self-start" />
                <p className="leading-7 text-white/75">{l.description}</p>
                <span className="btn btn-accent mt-2 w-fit">اكتشفي {l.name} ←</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED MODEL */}
      <section className="bg-cream py-20">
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
      <section className="bg-brand py-20 text-white">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="eyebrow">بسيطة جدًا</p>
            <h2 className="font-display text-3xl sm:text-4xl">إزاي تطلبي من امبريال؟</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["1", "اختاري الموديل واللون", "تصفحي الكولكشنز وشوفي كل الألوان والمواصفات."],
              ["2", "اطلبي على الواتساب", "زرار واحد بيبعت لنا اسم الموديل واللون اللي اخترتيه."],
              ["3", "استلمي من أقرب تاجر", "هنوصلك بأقرب تاجر امبريال ليكي تشوفي وتستلمي منه."],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <span className="bg-gold grid h-12 w-12 place-items-center rounded-full font-display text-xl text-white">{n}</span>
                <h3 className="mt-5 font-display text-xl">{t}</h3>
                <p className="mt-2 leading-7 text-white/65">{d}</p>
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
