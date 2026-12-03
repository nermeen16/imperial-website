import type { Metadata } from "next";
import TraderForm from "./TraderForm";

export const metadata: Metadata = { title: "للتجار" };

const benefits = [
  ["أسعار جملة منافسة", "خصومات حسب حجم الطلب وعروض موسمية خاصة بالتجار."],
  ["تشكيلة جهاز كاملة", "مفارش، ملايات، كوفرتات، بطاطين ولحافات — كل اللي العروسة محتاجاه من مكان واحد."],
  ["عملاء من الموقع", "اسم محلك هيظهر في صفحة «أقرب تاجر» والعرايس هيوصلولك مباشرة."],
  ["تصميمات خاصة", "طلبات التصميم الخاص اللي جاية من عملائك بتتبعتلك بالسعر والميعاد."],
];

export default function TradersPage() {
  return (
    <>
      <section className="bg-gold-deep py-16">
        <div className="container-x max-w-3xl">
          <p className="text-sm font-bold text-accent-light">شراكة امبريال</p>
          <h1 className="font-display text-4xl leading-snug sm:text-5xl">كن تاجر معتمد لامبريال</h1>
          <p className="mt-4 text-lg leading-8 text-white/85">
            انضم لشبكة تجار امبريال في كل محافظات مصر، ووفّر لعملائك منتجات جهاز العروسة بجودة عالية.
          </p>
        </div>
      </section>
      <section className="container-x grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(([t, d]) => (
          <div key={t} className="rounded-3xl bg-cream p-7">
            <span className="mb-4 block h-1 w-10 rounded bg-accent" />
            <h2 className="font-display text-lg text-brand">{t}</h2>
            <p className="mt-2 text-sm leading-7 text-black/65">{d}</p>
          </div>
        ))}
      </section>
      <section className="container-x max-w-3xl">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
          <h2 className="font-display text-2xl text-brand">سجّل بياناتك</h2>
          <p className="mb-8 mt-1 text-sm text-black/55">هنتواصل معاك على الواتساب خلال 24 ساعة.</p>
          <TraderForm />
        </div>
      </section>
    </>
  );
}
