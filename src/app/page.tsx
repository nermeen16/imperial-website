import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import BestSellers from "@/components/BestSellers";
import HeroSlider from "@/components/HeroSlider";
import ProductRail from "@/components/ProductRail";
import AudienceCards, { type Audience } from "@/components/v2/AudienceCards";
import ColorCard from "@/components/v2/ColorCard";
import { Coverage, OrderFast, SectionHead, TrustedBy } from "@/components/v2/Sections";
import { dealers } from "@/lib/dealers";
import { categories, getLine, heroSlides, lines, products } from "@/lib/data";

export default function Home() {
  const featured = products.find((p) => p.featured) ?? products[0];
  const audiences: Audience[] = [
    { key: "bride", tab: "للعروسة", title: "للعروسة", text: "اختاري موديلك ولونه، شوفيه على السرير 3D، واطلبيه على الواتساب في ثانية.", stat: `${products.length} موديل في كولكشن 2027`, cta: "شوفي الموديلات", href: "/products", image: "/banners/contact-mobile.webp" },
    { key: "trader", tab: "للتاجر", title: "للتجار", text: "أسعار جملة وكولكشنز ناتاليا وامبريال كاملة، وعملاء بيوصلولك من الموقع على طول.", stat: `${dealers.length} تاجر معتمد`, cta: "سجّل كتاجر", href: "/traders" },
    { key: "custom", tab: "تصميم خاص", title: "تصميم خاص", text: "عندك موديل في دماغك؟ ابعتي صورته واسم تاجرك، ونجهزهولك ونبلغ التاجر يكلمك.", stat: "صورة + اسم التاجر بس", cta: "اطلبي تصميمك", href: "/contact#custom" },
  ];

  return (
    <>
      {/* HERO SLIDER */}
      <HeroSlider slides={heroSlides} />

      {/* TRUSTED BY — شريط التجار المتحرك (زي النسخة التانية) */}
      <TrustedBy />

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

      {/* COLOR PICK (زي النسخة التانية) */}
      <section className="overflow-hidden bg-[linear-gradient(180deg,#fff,#fcf8ef_40%,#fff)] py-12 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="امبريال · ألوان الموسم" sub="كل موديل بكل ألوانه الحقيقية. اختاري اللون اللي يناسب أوضتك وابعتيه لنا على طول.">
            اختاري لونك.. <span className="gold-text">وشوفيه</span><br className="hidden sm:block" /> قبل ما تطلبي
          </SectionHead>
          <ColorCard product={featured} lineName={getLine(featured.line)?.name ?? ""} />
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

      {/* ORDER FAST (زي النسخة التانية) */}
      <OrderFast />

      {/* AUDIENCES (زي النسخة التانية) */}
      <section className="container-x py-12 sm:py-24">
        <SectionHead eyebrow="امبريال · سهلة وقريبة">
          كل اللي محتاجاه.. <span className="gold-text">بسهولة</span><br className="hidden sm:block" /> وفخامة في مكان واحد
        </SectionHead>
        <AudienceCards items={audiences} />
      </section>

      {/* COVERAGE (زي النسخة التانية) */}
      <Coverage />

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
