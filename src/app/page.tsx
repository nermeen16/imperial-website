import Image from "next/image";
import Link from "next/link";
import AutoVideo from "@/components/AutoVideo";
import BestSellers from "@/components/BestSellers";
import ProductRail from "@/components/ProductRail";
import AudienceCards, { type Audience } from "@/components/v2/AudienceCards";
import ColorCard from "@/components/v2/ColorCard";
import Hero from "@/components/v2/Hero";
import { Coverage, CtaBanner, OrderFast, SectionHead, TrustedBy } from "@/components/v2/Sections";
import { dealers } from "@/lib/dealers";
import { getLine, lines, products } from "@/lib/data";

// الصفحة الرئيسية — نسخة التصميم التانية (v2)
export default function Home() {
  const featured = products.find((p) => p.featured) ?? products[0];
  const audiences: Audience[] = [
    { key: "bride", tab: "للعروسة", title: "للعروسة", text: "اختاري موديلك ولونه، شوفيه على السرير 3D، واطلبيه على الواتساب في ثانية.", stat: `${products.length} موديل في كولكشن 2027`, cta: "شوفي الموديلات", href: "/products" },
    { key: "trader", tab: "للتاجر", title: "للتجار", text: "أسعار جملة وكولكشنز ناتاليا وامبريال كاملة، وعملاء بيوصلولك من الموقع على طول.", stat: `${dealers.length} تاجر معتمد`, cta: "سجّل كتاجر", href: "/traders" },
    { key: "custom", tab: "تصميم خاص", title: "تصميم خاص", text: "عندك موديل في دماغك؟ ابعتي صورته واسم تاجرك، ونجهزهولك ونبلغ التاجر يكلمك.", stat: "صورة + اسم التاجر بس", cta: "اطلبي تصميمك", href: "/contact#custom" },
  ];

  return (
    <>
      {/* 1. HERO */}
      <Hero />

      {/* 2. TRUSTED BY (dealers) */}
      <TrustedBy />

      {/* MODELS RAIL */}
      <section className="container-x pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="pill-eyebrow">ناتاليا · شتا 2027</span>
            <h2 className="title-v2 mt-3">موديلات <span className="gold-text">الشتا</span></h2>
          </div>
          <Link href="/collections/natalia" className="btn btn-dark !py-2 text-sm">كل موديلات ناتاليا ←</Link>
        </div>
        <ProductRail products={products.filter((p) => p.line === "natalia")} />
      </section>

      {/* 3. AUDIENCES */}
      <section className="container-x py-20 sm:py-24">
        <SectionHead eyebrow="امبريال · سهلة وقريبة">
          كل اللي محتاجاه.. <span className="gold-text">بسهولة</span><br className="hidden sm:block" /> وفخامة في مكان واحد
        </SectionHead>
        <AudienceCards items={audiences} />
      </section>

      {/* 4. COLOR PICK */}
      <section className="overflow-hidden bg-[linear-gradient(180deg,#fff,#fcf8ef_40%,#fff)] py-20 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="امبريال · ألوان الموسم" sub="كل موديل بكل ألوانه الحقيقية. اختاري اللون اللي يناسب أوضتك وابعتيه لنا على طول.">
            اختاري لونك.. <span className="gold-text">وشوفيه</span><br className="hidden sm:block" /> قبل ما تطلبي
          </SectionHead>
          <ColorCard product={featured} lineName={getLine(featured.line)?.name ?? ""} />
        </div>
      </section>

      {/* 5. COVERAGE */}
      <Coverage />

      {/* VIDEOS */}
      <section className="container-x pb-8">
        <SectionHead eyebrow="امبريال · شوفي بنفسك">من <span className="gold-text">كولكشن 2027</span></SectionHead>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          {lines.map((l) => (
            <Link key={l.slug} href={`/collections/${l.slug}`} className="soft-card group block p-2">
              <div className="overflow-hidden rounded-[1.1rem]">
                <AutoVideo src={l.video} poster={l.slug === "natalia" ? "/videos/natalia-poster.jpg" : "/videos/imperial-poster.jpg"} label={`فيديو ${l.name}`} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-center justify-between px-3 py-3">
                <Image src={l.logo} alt={l.nameEn} width={400} height={70} className="h-5 w-auto" />
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-brand">{l.season}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. ORDER FAST */}
      <OrderFast />

      {/* 7. CTA */}
      <CtaBanner />

      {/* BEST SELLERS — آخر الصفحة */}
      <div className="pb-20">
        <BestSellers products={products.filter((p) => p.bestSeller)} />
      </div>
    </>
  );
}
