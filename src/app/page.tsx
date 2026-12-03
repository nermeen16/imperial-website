import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";
import { categories, products } from "@/lib/data";
import { site } from "@/lib/site";

const catColors = ["#c9a66b", "#9bb7cf", "#d9a5a7", "#b98c5f", "#ebe0c9", "#e3b5b8"];
const catPatterns = ["damask", "stripes", "quilted", "plain", "quilted", "floral"] as const;

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="space-y-6">
            <p className="eyebrow">مجموعة العروسة {new Date().getFullYear()}</p>
            <h1 className="font-display text-4xl leading-[1.35] text-brand sm:text-5xl lg:text-6xl">
              كل اللي العروسة
              <br />
              <span className="text-accent">محتاجاه لبيتها</span>
            </h1>
            <p className="max-w-lg text-lg leading-8 text-black/70">
              مفارش، ملايات، كوفرتات، بطاطين ولحافات بجودة امبريال. اختاري الموديل واللون اللي يعجبك، واعرفي أقرب تاجر ليكي.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary">تصفحي المنتجات</Link>
              <Link href="/where-to-buy" className="btn btn-outline text-brand">أقرب تاجر ليكي</Link>
            </div>
            <div className="flex gap-8 pt-4">
              {[
                ["+50", "موديل"],
                ["+100", "تاجر معتمد"],
                ["27", "محافظة"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-brand">{n}</p>
                  <p className="text-sm text-black/60">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-0 rounded-[3rem] bg-accent-light/60 rotate-3" />
            <ProductVisual shape="bed" pattern="damask" color="#c9a66b" alt="مفرش امبريال" priority className="relative aspect-[4/3] rounded-[2.5rem] shadow-xl" />
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-white px-5 py-4 shadow-lg">
              <p className="text-xs text-black/50">اطلبي موديلك مباشرة</p>
              <p className="font-bold text-brand">على الواتساب</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow">تسوقي حسب القسم</p>
          <h2 className="section-title">أقسامنا</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className="group text-center">
              <div className="overflow-hidden rounded-full bg-cream ring-1 ring-black/5 transition group-hover:ring-accent group-hover:ring-2">
                <ProductVisual shape={c.shape} pattern={catPatterns[i]} color={catColors[i]} alt={c.name} className="aspect-square transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="mt-3 font-bold text-brand group-hover:text-accent">{c.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">مختارات امبريال</p>
              <h2 className="section-title">الأكثر طلبًا</h2>
            </div>
            <Link href="/products" className="font-bold text-brand hover:text-accent">كل المنتجات ←</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container-x py-20">
        <div className="mb-12 text-center">
          <p className="eyebrow">بسيطة جدًا</p>
          <h2 className="section-title">إزاي تطلبي من امبريال؟</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["1", "اختاري الموديل", "تصفحي المنتجات وشوفي كل الألوان والمواصفات والمقاسات."],
            ["2", "اطلبي على الواتساب", "دوسي «اطلبي على واتساب» وهيتبعت لنا الموديل واللون اللي اخترتيه."],
            ["3", "استلمي من أقرب تاجر", "هنوصلك بأقرب تاجر امبريال ليكي تشوفي وتستلمي منه."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent font-display text-xl text-white">{n}</span>
              <h3 className="mt-5 font-display text-xl text-brand">{t}</h3>
              <p className="mt-2 leading-7 text-black/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOM + TRADERS */}
      <section className="container-x grid gap-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-brand p-10 text-white">
          <p className="eyebrow">تصميم خاص</p>
          <h2 className="mt-2 font-display text-3xl leading-snug">عندك موديل في دماغك؟<br />احنا نعملهولك</h2>
          <p className="mt-4 max-w-md leading-7 text-white/75">
            ابعتي صورة الموديل اللي عاجبك واسم التاجر اللي عرفتينا منه، وهنجهزه ونبلغ التاجر بالسعر والميعاد عشان يتواصل معاكي.
          </p>
          <Link href="/contact#custom" className="btn btn-accent mt-7">اطلبي تصميمك الخاص</Link>
          <svg className="absolute -left-10 -bottom-10 opacity-10" width="220" height="200" viewBox="0 0 34 30"><path d="M2 24 L4 8 L11 15 L17 3 L23 15 L30 8 L32 24 Z" fill="#fff" /></svg>
        </div>
        <div className="rounded-3xl bg-accent-light/60 p-10">
          <p className="eyebrow">للتجار</p>
          <h2 className="mt-2 font-display text-3xl leading-snug text-brand">عايز تبقى تاجر معتمد<br />لـ{site.name}؟</h2>
          <p className="mt-4 max-w-md leading-7 text-black/70">
            أسعار جملة، تشكيلة كاملة لجهاز العروسة، وعملاء بيوصلولك من الموقع على طول.
          </p>
          <Link href="/traders" className="btn btn-primary mt-7">اعرف أكتر وسجّل</Link>
        </div>
      </section>
    </>
  );
}
