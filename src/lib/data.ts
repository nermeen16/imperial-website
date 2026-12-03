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
  nameEn?: string;
  line: LineSlug;
  category: string;
  description: string;
  colors: ProductColor[];
  sizes?: string[];
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
  price?: number; // بالجنيه — بيظهر بس لو site.showPrices = true
  kids?: boolean;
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
  { slug: "comforters", name: "دفايات", description: "دفايات شتوي ناعمة ودافية بأطقم مخدات" },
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
    name: "دفاية دوللي",
    nameEn: "DOLLY",
    line: "natalia",
    category: "comforters",
    price: 1695,
    description:
      "دفاية شتوي من قطيفة ناعمة بنقشة بارزة، مع أكياس مخدات بتصميمين: مقلّم بلمعة معدنية، ومنقوش بزخارف هندسية. موديل دولي من كولكشن ناتاليا شتا 2027 — متاح بخمس ألوان.",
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
      { label: "محتوى الطقم", value: "دفاية + أكياس مخدات بتصميمين" },
      { label: "الموسم", value: "شتوي" },
      { label: "تصميم", value: "Imperial — since 1983" },
    ],
    badge: "جديد 2027",
    featured: true,
  },
];

// ---- باقي موديلات ناتاليا شتا 2027 (من قائمة الأسعار) ----
// الصور لسه مجتش: الصفحات بتظهر بعلامة "الصور قريبًا".
// لما الصور توصل: ضيفي colors زي موديل دولي.
type Pending = [slug: string, name: string, category: string, price: number, kids?: boolean];
const pending: Pending[] = [
  ["galaxy", "دفاية جالاكسي", "comforters", 1370],
  ["dinosaur", "دفاية ديناصور", "comforters", 1925, true],
  ["unicorn", "دفاية يوني كورن", "comforters", 1650, true],
  ["marsilia", "دفاية مارسيليا", "comforters", 1480],
  ["natalia-brand-quilt", "لحاف ناتاليا براند", "quilts", 2175],
  ["natalia-viola-kids-quilt", "لحاف ناتاليا فيولا كيدز", "quilts", 2975, true],
  ["hello-kitty", "دفاية هالو كيتي", "comforters", 1975, true],
  ["mahy", "دفاية ماهي", "comforters", 1525],
  ["katy", "دفاية كاتي", "comforters", 1775],
  ["lily", "دفاية لي لي", "comforters", 1475],
  ["doby", "دفاية دوبي", "comforters", 1675],
  ["baby-bear", "دفاية بيبي بير", "comforters", 1825, true],
  ["pistache-quilt", "لحاف بيستاج كبير", "quilts", 2325],
  ["pistache-kids-quilt", "لحاف بيستاج أطفال", "quilts", 3375, true],
  ["acacia", "مفرش أكاسيا", "bed-sets", 2055],
  ["elvira", "مفرش ألفيرا", "bed-sets", 2095],
  ["perry", "مفرش بيري", "bed-sets", 2075],
  // TODO: أكدي نوع فالنتاين ولوكا (اتحطوا مؤقتًا في البطاطين)
  ["valentine", "فالنتاين", "blankets", 895],
  ["luka", "لوكا", "blankets", 960],
];

for (const [slug, name, category, price, kids] of pending) {
  products.push({
    slug,
    name,
    line: "natalia",
    category,
    price,
    kids,
    description: `${name} من كولكشن ناتاليا شتا 2027${kids ? " — تصميم مخصوص للأطفال" : ""}. الصور والألوان بتنزل قريب، وتقدري تطلبي تفاصيله دلوقتي على الواتساب.`,
    colors: [],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الموسم", value: "شتوي" },
      ...(kids ? [{ label: "مناسب لـ", value: "الأطفال" }] : []),
    ],
    badge: kids ? "أطفال" : undefined,
  });
}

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

// ---- سلايدر أول الصفحة الرئيسية ----
// لإضافة سلايد: حطي الصورة في public/slides/ وضيفي عنصر هنا
export type Slide = { image: string; eyebrow: string; title: string; text: string; cta: string; href: string };
export const heroSlides: Slide[] = [
  {
    image: "/collections/natalia-winter.webp",
    eyebrow: "ناتاليا · شتا 2027",
    title: "دفا يدوم.. وفخامة في كل تفصيلة",
    text: "كولكشن الشتا الجديد من امبريال: دفايات ولحافات ومفارش بقطيفة ناعمة ونقشات بارزة.",
    cta: "اكتشفي ناتاليا",
    href: "/collections/natalia",
  },
  {
    image: "/products/dolly/lavender.webp",
    eyebrow: "موديل الموسم",
    title: "دفاية دوللي.. بخمس ألوان",
    text: "كحلي، لافندر، سيلفر، موكا، ورمادي × برونزي — اختاري لونك واطلبيه على الواتساب.",
    cta: "شوفي الألوان",
    href: "/products/dolly",
  },
  {
    image: "/videos/imperial-poster.jpg",
    eyebrow: "امبريال · صيف 2027",
    title: "نوم أهدى.. بيبدأ من امبريال",
    text: "خط الصيف بخامات خفيفة ومريحة وتصميمات راقية لكل أوضة نوم.",
    cta: "اكتشفي امبريال",
    href: "/collections/imperial",
  },
  {
    image: "/products/dolly/charcoal.webp",
    eyebrow: "تصميم خاص للعروسة",
    title: "عندك موديل في دماغك؟ احنا نعملهولك",
    text: "ابعتي صورة الموديل واسم التاجر، وهنجهزه ونبلغ التاجر بالسعر والميعاد.",
    cta: "اطلبي تصميمك",
    href: "/contact#custom",
  },
];
