// إعدادات صفحة «صمّمي أوضتك» — ضيفي موديل جديد هنا بعد ما تحطي صورة القماش في public/3d/fabric
// كل لون محتاج صورتين: fabric/<id>.jpg (قماش مقرّب، يفضّل 768×768 من غير كلام) و fabric/<id>-sw.jpg (دايرة صغيرة)

export type RoomFabric = { id: string; name: string };
export type RoomModel = {
  id: string;
  name: string;
  slug: string; // رابط صفحة المنتج
  thumb: string;
  colors: RoomFabric[];
};

export const roomModels: RoomModel[] = [
  {
    id: "brand",
    name: "براند",
    slug: "natalia-brand-quilt",
    thumb: "/products/brand/mauve.webp",
    colors: [
      { id: "beige", name: "بيج" },
      { id: "mauve", name: "موف" },
      { id: "brown", name: "بني" },
      { id: "olive", name: "زيتي" },
      { id: "graphite", name: "رصاصي" },
    ],
  },
  {
    id: "dolly",
    name: "دوللي",
    slug: "dolly",
    thumb: "/products/dolly/navy.webp",
    colors: [
      { id: "dolly-navy", name: "كحلي" },
      { id: "dolly-lavender", name: "لافندر" },
    ],
  },
  { id: "mahy", name: "ماهي", slug: "mahy", thumb: "/products/mahy/rose.webp", colors: [{ id: "mahy-rose", name: "روز" }] },
  { id: "pistaj", name: "بستاج", slug: "pistache-quilt", thumb: "/products/pistaj/pink.webp", colors: [{ id: "pistaj-pink", name: "بينك" }] },
  { id: "elvira", name: "إلفيرا", slug: "elvira", thumb: "/products/elvira/offwhite.webp", colors: [{ id: "elvira-off", name: "أوف وايت" }] },
];

// ألوان الملايات — غيّريها للألوان المتاحة فعلًا
export const sheetColors = [
  { id: "white", name: "أبيض", hex: "#fbf9f4" },
  { id: "cream", name: "كريمي", hex: "#f1e4c8" },
  { id: "beige", name: "بيج", hex: "#dcc6a4" },
  { id: "grey", name: "رمادي", hex: "#c9c6c2" },
  { id: "blush", name: "روز فاتح", hex: "#efd3cf" },
  { id: "navy", name: "كحلي", hex: "#2f3b5c" },
];

export const pillowStyles = [
  { id: "same", name: "نفس اللحاف" },
  { id: "sheet", name: "لون الملاية" },
  { id: "mix", name: "مكس: لحاف + ملاية" },
];

export const roomStyles = [
  { id: "warm", name: "دافي ودهبي", wall: "#f1e7d4", wood: "#e9dcc4" },
  { id: "white", name: "أبيض هادي", wall: "#f4f2ee", wood: "#f7f4ee" },
  { id: "grey", name: "رمادي مودرن", wall: "#dcdad6", wood: "#9a958d" },
  { id: "wood", name: "خشب", wall: "#efe5d6", wood: "#8a6142" },
];

export type RoomState = { model: string; color: string; sheet: string; pillow: string; room: string };

export const defaultRoom: RoomState = { model: "brand", color: "mauve", sheet: "white", pillow: "mix", room: "warm" };

export function resolveRoom(s: RoomState) {
  const model = roomModels.find((m) => m.id === s.model) ?? roomModels[0];
  const color = model.colors.find((c) => c.id === s.color) ?? model.colors[0];
  const sheet = sheetColors.find((c) => c.id === s.sheet) ?? sheetColors[0];
  const pillow = pillowStyles.find((p) => p.id === s.pillow) ?? pillowStyles[2];
  const room = roomStyles.find((r) => r.id === s.room) ?? roomStyles[0];
  return { model, color, sheet, pillow, room };
}
