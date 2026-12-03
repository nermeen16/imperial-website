import type { Metadata } from "next";
import RoomDesigner from "./RoomDesigner";

export const metadata: Metadata = {
  title: "صمّمي أوضتك 3D",
  description: "اختاري اللحاف والملاية والمخدات من موديلات امبريال، وشوفي أوضتك 3D قبل ما تطلبي على الواتساب.",
};

export default function DesignRoomPage() {
  return (
    <div className="mx-auto w-full max-w-[1320px] lg:px-8 lg:pt-6 lg:pb-16">
      <div className="px-5 pt-5 pb-4 lg:px-0 lg:pt-0 lg:pb-5">
        <p className="eyebrow">جديد · 3D</p>
        <h1 className="section-title !text-3xl lg:!text-4xl">صمّمي أوضتك</h1>
        <p className="mt-1 hidden text-black/55 sm:block">اختاري اللحاف والملاية والمخدات من موديلاتنا، وشوفي الأوضة كلها قبل ما تطلبي</p>
      </div>
      <RoomDesigner />
    </div>
  );
}
