import Image from "next/image";
import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsBrowser from "./ProductsBrowser";

export const metadata: Metadata = { title: "المنتجات" };

export default function ProductsPage() {
  return (
    <>
      {/* غلاف الصفحة: تصميم جاهز والكلام جوّه الصورة */}
      <section className="bg-white">
        <h1 className="sr-only">كل المنتجات — منتجات امبريال</h1>
        <div className="mx-auto max-w-[760px]">
          <Image src="/banners/products-hero.webp" alt="كل المنتجات — اختاري الكولكشن والقسم، ودوسي على أي موديل عشان تشوفي ألوانه ومواصفاته" width={1775} height={2000} priority unoptimized className="h-auto w-full" />
        </div>
      </section>

      <Suspense fallback={<div className="container-x py-20 text-center">جاري التحميل…</div>}>
        <ProductsBrowser />
      </Suspense>
    </>
  );
}
