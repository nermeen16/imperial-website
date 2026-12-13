import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import BestSellers from "@/components/BestSellers";
import ColorShowcase from "@/components/ColorShowcase";
import HeroSlider from "@/components/HeroSlider";
import ProductRail from "@/components/ProductRail";
import { categories, heroSlides, lines, products } from "@/lib/data";
import { site } from "@/lib/site";

export default function Home() {
  const featured = products.find((p) => p.featured) ?? products[0];

  return (
    <>
      {/* HERO SLIDER */}
      <HeroSlider slides={heroSlides} />

      {/* WINTER MODELS RAIL */}
      <section className="container-x pt-10 sm:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">ناتاليا · شتا 2027</p>
            <h2 className="section-title">موديلات الشتا</h2>
          </div>
          <Link href="/collections/natalia" className="font-bold text-brand hover:text-accent">كل موديلات ناتاليا ←</Link>
        </div>
        <ProductRail products={products.filter((p) => p.line === "natalia")} />
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="container-x scroll-mt-28 py-12 sm:py-20">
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
      <section className="bg-gold-deep py-12 sm:py-20">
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
      <section className="py-12 sm:py-20">
        <div className="container-x">
          <ColorShowcase product={featured} />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-12 sm:py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow">كل اللي العروسة محتاجاه</p>
          <h2 className="section-title">أقسام امبريال</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => {
            const inCat = products.filter((p) => p.category === c.slug);
            const count = inCat.length;
            // صورة الغلاف: أول موديل في القسم ليه صورة (الأكثر طلبًا الأول)
            const withImg = [...inCat].sort((a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller)).find((p) => p.cover || p.colors[0]?.images[0]);
            // صور الأقسام من غير كلام عليها
            const fixed: Record<string, string> = {
              comforters: "/products/galaxy/sky-room.webp",
              quilts: "/products/pistaj/cream.webp",
              "bed-sets": "/categories/bed-sets.webp",
              sheets: "/categories/sheets.webp",
              "bride-sets": "/banners/contact-mobile.webp",
            };
            const cover = fixed[c.slug] ?? (withImg ? withImg.cover ?? withImg.colors[0].images[0] : undefined);
            return (
              <Link key={c.slug} href={`/products?category=${c.slug}`} className="group overflow-hidden rounded-2xl border border-black/5 bg-white text-center shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  {cover ? (
                    <Image src={cover} alt={c.name} fill sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 17vw" className={`object-cover transition duration-700 group-hover:scale-105 ${c.slug === "bride-sets" ? "object-[20%_center]" : ""}`} />
                  ) : (
                    <div className="bg-gold-deep grid h-full place-items-center">
                      <Image src="/brand/imperial-logo-white.png" alt="" width={1378} height={184} className="h-4 w-auto opacity-90" />
                    </div>
                  )}
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-lg text-brand group-hover:text-accent">{c.name}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-black/50">{c.description}</p>
                  <p className="mt-2 text-xs font-bold text-accent">{count ? `${count} موديل` : "قريبًا"}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-cream py-12 sm:py-20">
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
      <section className="container-x grid gap-6 pt-10 sm:pt-20 lg:grid-cols-2">
        {/* على الموبايل والتابلت: الكلام فوق صورة العروسة */}
        <div className="relative flex min-h-[560px] flex-col justify-end overflow-hidden rounded-3xl bg-cream p-8 sm:min-h-[480px] sm:p-10 lg:block lg:min-h-0">
          <Image src="/banners/contact-mobile.webp" alt="" aria-hidden fill sizes="(max-width:1024px) 100vw, 1px" className="object-cover object-[22%_center] lg:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a2706]/95 via-[#3a2706]/55 to-transparent lg:hidden" />
          <div className="relative">
          <p className="eyebrow max-lg:!text-accent-light">تصميم خاص</p>
          <h2 className="mt-2 font-display text-3xl leading-snug text-brand max-lg:text-white max-lg:drop-shadow">عندك موديل في دماغك؟<br />احنا نعملهولك</h2>
          <p className="mt-4 max-w-md leading-7 text-black/65 max-lg:text-white/90">
            ابعتي صورة الموديل اللي عاجبك واسم التاجر اللي عرفتينا منه، وهنجهزه ونبلغ التاجر بالسعر والميعاد عشان يتواصل معاكي.
          </p>
          <Link href="/contact#custom" className="btn btn-accent mt-7">اطلبي تصميمك الخاص</Link>
          </div>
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

      {/* BEST SELLERS — آخر الصفحة */}
      <div className="sm:pb-20">
        <BestSellers products={products.filter((p) => p.bestSeller)} />
      </div>

      {/* بانر السنة الجديدة قبل الفوتر — صورة للكمبيوتر وصورة للموبايل */}
      <section className="container-x pt-8 pb-2 sm:pt-20 sm:pb-0">
        <Link href="/products" aria-label="Happy New Year 2027 — كل المنتجات" className="block overflow-hidden rounded-3xl shadow-lg">
          <Image src="/banners/newyear-mobile.webp" alt="Happy New Year 2027 — ناتاليا وامبريال" width={1333} height={2000} unoptimized className="h-auto w-full md:hidden" />
          <Image src="/banners/newyear-desktop.webp" alt="Happy New Year 2027 — ناتاليا وامبريال" width={2000} height={828} unoptimized className="hidden h-auto w-full md:block" />
        </Link>
        <div className="mt-6 flex justify-center sm:mt-8">
          <Link href="/products" className="btn btn-accent !px-8 !py-3.5 text-lg shadow-lg">إبدأي سنة جديدة مع إمبريال ←</Link>
        </div>
      </section>
    </>
  );
}
