import type { Metadata } from "next";
import Image from "next/image";
import DealerFinder from "./DealerFinder";

export const metadata: Metadata = { title: "أقرب تاجر" };

export default function WhereToBuy() {
  return (
    <>
      {/* غلاف الصفحة: تصميم جاهز والكلام جوّه الصورة */}
      <section className="container-x pt-4 sm:pt-6">
        <h1 className="sr-only">اعرفي أقرب تاجر امبريال ليكي</h1>
        <Image src="/banners/dealers-cover.webp" alt="اعرفي أقرب تاجر امبريال ليكي من موقعنا في ثواني" width={2160} height={1484} priority unoptimized className="h-auto w-full rounded-3xl shadow-lg" />
        <p className="mt-5 text-center text-black/60">اختاري محافظتك أو اسمحي للموقع يعرف مكانك، وهنرتبلك التجار من الأقرب للأبعد.</p>
      </section>
      <DealerFinder />
    </>
  );
}
