import Image from "next/image";
import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsBrowser from "./ProductsBrowser";

export const metadata: Metadata = { title: "المنتجات" };

export default function ProductsPage() {
  return (
    <>
      {/* غلاف الصفحة: الكلام فوق صورة ناتاليا الشتا + امبريال الصيف */}
      <section className="relative flex h-[440px] items-end overflow-hidden sm:h-[500px] lg:h-[620px]">
        <Image src="/banners/products-cover.webp" alt="كولكشن ناتاليا للشتا وامبريال للصيف" fill priority unoptimized sizes="100vw" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3a2706]/65 via-[#3a2706]/10 via-45% to-transparent" />
        <div className="container-x relative pb-10 text-center text-white sm:pb-12">
          <p className="font-bold tracking-wide text-accent-light">منتجات امبريال</p>
          <h1 className="mt-1 font-display text-3xl leading-snug [text-shadow:0_2px_12px_rgba(0,0,0,.45)] sm:text-4xl">كل المنتجات</h1>
          <p className="mx-auto mt-2 max-w-xl leading-7 text-white [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">اختاري الكولكشن والقسم، ودوسي على أي موديل عشان تشوفي ألوانه ومواصفاته.</p>
        </div>
      </section>
      <Suspense fallback={<div className="container-x py-20 text-center">جاري التحميل…</div>}>
        <ProductsBrowser />
      </Suspense>
    </>
  );
}
