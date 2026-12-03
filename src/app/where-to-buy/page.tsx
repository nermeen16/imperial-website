import type { Metadata } from "next";
import DealerFinder from "./DealerFinder";

export const metadata: Metadata = { title: "أقرب تاجر" };

export default function WhereToBuy() {
  return (
    <>
      <section className="bg-cream py-12">
        <div className="container-x">
          <p className="eyebrow">أماكن البيع</p>
          <h1 className="section-title">اعرفي أقرب تاجر امبريال ليكي</h1>
          <p className="mt-2 max-w-2xl text-black/60">
            اختاري محافظتك أو اسمحي للموقع يعرف مكانك، وهنرتبلك التجار من الأقرب للأبعد.
          </p>
        </div>
      </section>
      <DealerFinder />
    </>
  );
}
