// ============================================================
//  بيانات الكولكشنز والمنتجات والتجار
//  لإضافة موديل جديد: حطي صوره في public/products/<اسم-الموديل>/
//  وضيفي عنصر جديد في products تحت.
//  (بعدين هتتنقل للوحة تحكم / باك إند)
// ============================================================

export type LineSlug = "natalia" | "imperial";

export type Line = {
  slug: LineSlug;
  name: string;
  nameEn: string;
  season: string;
  tagline: string;
  description: string;
  logo: string;
  logoWhite: string;
  video: string;
  poster: string;
};

export type Category = { slug: string; name: string; description: string };

export type ProductColor = { name: string; hex: string; images: string[] };

export type Product = {
  slug: string;
  name: string;
  nameEn: string;
  line: LineSlug;
  category: string;
  description: string;
  colors: ProductColor[];
  sizes?: string[];
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
};

export type Dealer = {
  id: string;
  name: string;
  governorate: string;
  city: string;
  address: string;
  phone: string;
  whatsapp?: string;
  lat: number;
  lng: number;
};

export const lines: Line[] = [
  {
    slug: "natalia",
    name: "ناتاليا",
    nameEn: "NATALIA",
    season: "كولكشن الشتا 2027",
    tagline: "Excellency Lasts",
    description:
      "خط الشتا من امبريال: قطيفة ناعمة بنقشات بارزة ولمعة هادية، دفا وفخامة لأوضة نومك طول الشتا.",
    logo: "/brand/natalia-logo.png",
    logoWhite: "/brand/natalia-logo-white.png",
    video: "/videos/natalia.mp4",
    poster: "/collections/natalia-winter.webp",
  },
  {
    slug: "imperial",
    name: "امبريال",
    nameEn: "IMPERIAL",
    season: "كولكشن الصيف 2027",
    tagline: "Luxury in every detail",
    description:
      "خط الصيف من امبريال: خامات خفيفة ومريحة بتصميمات راقية، لنوم أهدى وأحلى في الأيام الحر.",
    logo: "/brand/imperial-logo.png",
    logoWhite: "/brand/imperial-logo-white.png",
    video: "/videos/imperial.mp4",
    poster: "/videos/imperial-poster.jpg", // صورة كارت الكولكشن
  },
];

export const categories: Category[] = [
  { slug: "coverlets", name: "كوفرتات", description: "كوفرتات مبطنة بأطقم مخدات متناسقة" },
  { slug: "bed-sets", name: "مفارش", description: "مفارش سرير كاملة كلاسيك ومودرن" },
  { slug: "sheets", name: "ملايات", description: "ملايات ناعمة بمقاسات مختلفة" },
  { slug: "blankets", name: "بطاطين", description: "بطاطين دافية وناعمة" },
  { slug: "quilts", name: "لحافات", description: "لحافات بحشو عالي الجودة" },
  { slug: "bride-sets", name: "أطقم العروسة", description: "باكدجات متكاملة لجهاز العروسة" },
];

const dolly = (c: string) => `/products/dolly/${c}.webp`;

export const products: Product[] = [
  {
    slug: "dolly",
    name: "موديل دولي",
    nameEn: "DOLLY",
    line: "natalia",
    category: "coverlets",
    description:
      "كوفرتة شتوي من قطيفة ناعمة بنقشة بارزة، مع أكياس مخدات بتصميمين: مقلّم بلمعة معدنية، ومنقوش بزخارف هندسية. موديل دولي من كولكشن ناتاليا شتا 2027 — متاح بخمس ألوان.",
    colors: [
      { name: "كحلي", hex: "#253c74", images: [dolly("navy"), "/collections/natalia-winter.webp"] },
      { name: "لافندر", hex: "#a493ad", images: [dolly("lavender")] },
      { name: "سيلفر", hex: "#a6a7ab", images: [dolly("silver")] },
      { name: "موكا", hex: "#a2967f", images: [dolly("mocha")] },
      { name: "رمادي × برونزي", hex: "#6e6765", images: [dolly("charcoal")] },
    ],
    // TODO: أكدي المواصفات والمقاسات الحقيقية
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بنقشة بارزة (Embossed velvet)" },
      { label: "محتوى الطقم", value: "كوفرتة + أكياس مخدات بتصميمين" },
      { label: "الموسم", value: "شتوي" },
      { label: "تصميم", value: "Imperial — since 1983" },
    ],
    badge: "جديد 2027",
    featured: true,
  },
];

export const dealers: Dealer[] = [
  { id: "d1", name: "معرض النور للمفروشات", governorate: "القاهرة", city: "مدينة نصر", address: "شارع عباس العقاد", phone: "01000000001", lat: 30.0566, lng: 31.3301 },
  { id: "d2", name: "مفروشات الأمل", governorate: "القاهرة", city: "شبرا", address: "شارع شبرا الرئيسي", phone: "01000000002", lat: 30.0835, lng: 31.2445 },
  { id: "d3", name: "بيت العروسة", governorate: "الجيزة", city: "فيصل", address: "شارع فيصل - محطة الطالبية", phone: "01000000003", lat: 30.0131, lng: 31.1802 },
  { id: "d4", name: "دار الجهاز", governorate: "الإسكندرية", city: "سيدي بشر", address: "شارع خالد بن الوليد", phone: "01000000004", lat: 31.2565, lng: 29.9894 },
  { id: "d5", name: "معارض السلطان", governorate: "الدقهلية", city: "المنصورة", address: "شارع الجمهورية", phone: "01000000005", lat: 31.0409, lng: 31.3785 },
  { id: "d6", name: "مفروشات الحرية", governorate: "الغربية", city: "المحلة الكبرى", address: "ميدان الشون", phone: "01000000006", lat: 30.9697, lng: 31.1669 },
  { id: "d7", name: "الأميرة للمفروشات", governorate: "الشرقية", city: "الزقازيق", address: "شارع طلبة عويضة", phone: "01000000007", lat: 30.5877, lng: 31.502 },
  { id: "d8", name: "جهاز العمر", governorate: "أسيوط", city: "أسيوط", address: "شارع الجمهورية", phone: "01000000008", lat: 27.1809, lng: 31.1837 },
];

export const governorates = Array.from(new Set(dealers.map((d) => d.governorate)));

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const allGovernorates = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الدقهلية", "الشرقية", "الغربية", "المنوفية", "البحيرة",
  "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "الفيوم", "بني سويف", "المنيا", "أسيوط",
  "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", "مطروح", "شمال سيناء", "جنوب سيناء",
];

export function getLine(slug: string) {
  return lines.find((l) => l.slug === slug);
}
