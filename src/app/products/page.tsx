import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsBrowser from "./ProductsBrowser";

export const metadata: Metadata = { title: "المنتجات" };

export default function ProductsPage() {
  return (
    <>
      <section className="bg-cream py-12">
        <div className="container-x">
          <p className="eyebrow">منتجات امبريال</p>
          <h1 className="section-title">كل المنتجات</h1>
          <p className="mt-2 text-black/60">اختاري الكولكشن والقسم، ودوسي على أي موديل عشان تشوفي ألوانه ومواصفاته.</p>
        </div>
      </section>
      <Suspense fallback={<div className="container-x py-20 text-center">جاري التحميل…</div>}>
        <ProductsBrowser />
      </Suspense>
    </>
  );
}
