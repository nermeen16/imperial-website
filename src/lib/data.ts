// ============================================================
//  بيانات المنتجات والتجار — المرحلة الأولى (فرونت بس)
//  بعدين هنجيبها من الباك إند / لوحة تحكم بدل الملف ده.
//  لإضافة صور حقيقية: حطي الصور في public/products/...
//  واكتبي مساراتها في images لكل لون.
// ============================================================

export type Shape = "bed" | "folded" | "duvet";
export type Pattern = "plain" | "damask" | "stripes" | "quilted" | "floral";

export type Category = {
  slug: string;
  name: string;
  description: string;
  shape: Shape;
};

export type ProductColor = {
  name: string;
  hex: string;
  images?: string[]; // مسارات صور حقيقية (اختياري)
};

export type Product = {
  slug: string;
  code: string; // كود الموديل
  name: string;
  category: string; // category slug
  description: string;
  pattern: Pattern;
  colors: ProductColor[];
  sizes: string[];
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

export const categories: Category[] = [
  { slug: "bed-sets", name: "مفارش سرير", description: "أطقم مفارش كاملة بتصميمات كلاسيك ومودرن", shape: "bed" },
  { slug: "sheets", name: "ملايات", description: "ملايات قطن ناعمة بمقاسات مختلفة", shape: "folded" },
  { slug: "coverlets", name: "كوفرتات", description: "كوفرتات مبطنة خفيفة لكل المواسم", shape: "bed" },
  { slug: "blankets", name: "بطاطين", description: "بطاطين دافية وناعمة جدًا", shape: "folded" },
  { slug: "quilts", name: "لحافات", description: "لحافات بحشو فايبر عالي الجودة", shape: "duvet" },
  { slug: "bride-sets", name: "أطقم العروسة", description: "باكدجات متكاملة لجهاز العروسة", shape: "bed" },
];

export const products: Product[] = [
  {
    slug: "royal-damask-bed-set",
    code: "IMP-101",
    name: "مفرش رويال داماسك",
    category: "bed-sets",
    description:
      "مفرش فاخر بنقشة داماسك كلاسيك مطرزة، بيدي أوضة النوم لمسة ملكية. الطقم كامل ومناسب جدًا لجهاز العروسة.",
    pattern: "damask",
    colors: [
      { name: "ذهبي", hex: "#c9a66b" },
      { name: "أوف وايت", hex: "#ece3d3" },
      { name: "نبيتي", hex: "#7a2e3a" },
      { name: "رمادي", hex: "#8d8f94" },
    ],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "الخامة", value: "جاكار قطن مخلوط" },
      { label: "عدد القطع", value: "7 قطع" },
      { label: "محتوى الطقم", value: "مفرش، 2 كيس مخدة كبير، 2 خدادية، 2 مخدة ديكور" },
      { label: "الغسيل", value: "غسيل هادئ 30°" },
      { label: "بلد الصنع", value: "مصر" },
    ],
    badge: "الأكثر طلبًا",
    featured: true,
  },
  {
    slug: "luna-quilted-coverlet",
    code: "IMP-205",
    name: "كوفرتة لونا مبطنة",
    category: "coverlets",
    description: "كوفرتة مبطنة بخياطة كاروهات ناعمة، خفيفة ودافية في نفس الوقت، تنفع صيف وشتا.",
    pattern: "quilted",
    colors: [
      { name: "بيج", hex: "#d8c3a5" },
      { name: "سماوي", hex: "#9bb7cf" },
      { name: "روز", hex: "#d9a5a7" },
      { name: "زيتي", hex: "#6f7a5a" },
    ],
    sizes: ["220 × 240 سم", "240 × 260 سم"],
    specs: [
      { label: "الخامة", value: "مايكروفايبر مبطن" },
      { label: "عدد القطع", value: "3 قطع" },
      { label: "الحشو", value: "فايبر 150 جم" },
      { label: "الغسيل", value: "يغسل في الغسالة" },
    ],
    featured: true,
  },
  {
    slug: "cotton-stripe-sheet",
    code: "IMP-310",
    name: "ملاية قطن سترايب",
    category: "sheets",
    description: "ملاية قطن 100% بخطوط ساتان رفيعة، ناعمة على الجلد وبتستحمل الغسيل الكتير.",
    pattern: "stripes",
    colors: [
      { name: "أبيض", hex: "#f4f1ea" },
      { name: "كحلي", hex: "#2c3a5a" },
      { name: "موف", hex: "#9c86a8" },
      { name: "بيج", hex: "#d9c7a7" },
      { name: "رمادي", hex: "#a3a5a8" },
    ],
    sizes: ["160 × 240 سم", "240 × 260 سم", "280 × 280 سم"],
    specs: [
      { label: "الخامة", value: "قطن مصري 100%" },
      { label: "الكثافة", value: "300 فتلة" },
      { label: "محتوى الطقم", value: "ملاية + 2 كيس مخدة" },
      { label: "الغسيل", value: "حتى 40°" },
    ],
    featured: true,
  },
  {
    slug: "velvet-touch-blanket",
    code: "IMP-412",
    name: "بطانية فيلفت تاتش",
    category: "blankets",
    description: "بطانية ناعمة جدًا بملمس قطيفة، تقيلة ودافية ومش بتوبّر.",
    pattern: "plain",
    colors: [
      { name: "كاميل", hex: "#b98c5f" },
      { name: "كحلي", hex: "#26324d" },
      { name: "رمادي فاتح", hex: "#b8b8b8" },
      { name: "نبيتي", hex: "#6e2a35" },
    ],
    sizes: ["200 × 220 سم", "220 × 240 سم"],
    specs: [
      { label: "الخامة", value: "بوليستر فلانيل" },
      { label: "الوزن", value: "4 كجم" },
      { label: "الطبقات", value: "طبقتين" },
      { label: "الغسيل", value: "غسيل هادئ" },
    ],
    badge: "جديد",
    featured: true,
  },
  {
    slug: "cloud-fiber-quilt",
    code: "IMP-520",
    name: "لحاف كلاود فايبر",
    category: "quilts",
    description: "لحاف خفيف كأنه سحابة، حشو فايبر سيليكون بيرجع لشكله وما بيتكتلش.",
    pattern: "quilted",
    colors: [
      { name: "أبيض", hex: "#f3f1ec" },
      { name: "سكري", hex: "#ebe0c9" },
    ],
    sizes: ["160 × 220 سم", "220 × 240 سم"],
    specs: [
      { label: "الخامة الخارجية", value: "قطن 100%" },
      { label: "الحشو", value: "فايبر سيليكون 400 جم/م²" },
      { label: "الموسم", value: "شتوي" },
      { label: "الغسيل", value: "يغسل في الغسالة" },
    ],
    featured: true,
  },
  {
    slug: "princess-bride-set",
    code: "IMP-601",
    name: "طقم برينسيس للعروسة",
    category: "bride-sets",
    description:
      "باكدج العروسة الكامل: مفرش مطرز، ملايتين، كوفرتة، وبطانية — كله متناسق مع بعضه في الألوان.",
    pattern: "floral",
    colors: [
      { name: "أوف وايت × ذهبي", hex: "#e9dfcc" },
      { name: "بينك", hex: "#e3b5b8" },
      { name: "بيبي بلو", hex: "#b7cbe0" },
    ],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "محتوى الباكدج", value: "مفرش 7 قطع + 2 ملاية + كوفرتة + بطانية" },
      { label: "الخامة", value: "جاكار وقطن" },
      { label: "التغليف", value: "شنطة هدايا فاخرة" },
      { label: "إمكانية التعديل", value: "متاح تعديل الألوان حسب الطلب" },
    ],
    badge: "عرض العروسة",
    featured: true,
  },
  {
    slug: "marble-bed-set",
    code: "IMP-115",
    name: "مفرش ماربل مودرن",
    category: "bed-sets",
    description: "تصميم مودرن بخطوط بسيطة وألوان هادية، مناسب للأوض العصرية.",
    pattern: "stripes",
    colors: [
      { name: "رمادي × أبيض", hex: "#c5c6c8" },
      { name: "بيج × بني", hex: "#c9b08f" },
      { name: "أخضر زيتي", hex: "#7c8565" },
    ],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "الخامة", value: "ساتان قطن" },
      { label: "عدد القطع", value: "6 قطع" },
      { label: "الغسيل", value: "غسيل هادئ 30°" },
    ],
  },
  {
    slug: "rose-garden-coverlet",
    code: "IMP-221",
    name: "كوفرتة روز جاردن",
    category: "coverlets",
    description: "كوفرتة بطبعة ورد ناعمة ورومانسية، مثالية لأوضة العروسة.",
    pattern: "floral",
    colors: [
      { name: "روز", hex: "#e1b4b4" },
      { name: "أوف وايت", hex: "#efe7da" },
      { name: "لافندر", hex: "#b9a9cc" },
    ],
    sizes: ["220 × 240 سم"],
    specs: [
      { label: "الخامة", value: "قطن مطبوع" },
      { label: "عدد القطع", value: "3 قطع" },
      { label: "الحشو", value: "فايبر خفيف" },
    ],
  },
  {
    slug: "satin-plain-sheet",
    code: "IMP-325",
    name: "ملاية ساتان سادة",
    category: "sheets",
    description: "ملاية ساتان لامعة بلمسة فندقية، متاحة بألوان كتير.",
    pattern: "plain",
    colors: [
      { name: "شامبين", hex: "#d8c29b" },
      { name: "فضي", hex: "#c2c4c8" },
      { name: "نبيتي", hex: "#74303c" },
      { name: "كحلي", hex: "#243050" },
      { name: "أبيض", hex: "#f5f3ee" },
    ],
    sizes: ["240 × 260 سم", "280 × 280 سم"],
    specs: [
      { label: "الخامة", value: "ساتان قطن" },
      { label: "محتوى الطقم", value: "ملاية + 4 كيس مخدة" },
    ],
  },
  {
    slug: "imperial-mink-blanket",
    code: "IMP-430",
    name: "بطانية امبريال منك",
    category: "blankets",
    description: "بطانية منك كوري فاخرة بنقشة بارزة، تقيلة جدًا ودافية.",
    pattern: "damask",
    colors: [
      { name: "بني", hex: "#7b5a43" },
      { name: "بيج", hex: "#cdb596" },
      { name: "رمادي", hex: "#8a8b8f" },
    ],
    sizes: ["220 × 240 سم"],
    specs: [
      { label: "الخامة", value: "منك كوري" },
      { label: "الوزن", value: "6 كجم" },
      { label: "الطبقات", value: "طبقتين" },
    ],
    badge: "جديد",
  },
  {
    slug: "summer-light-quilt",
    code: "IMP-535",
    name: "لحاف صيفي لايت",
    category: "quilts",
    description: "لحاف خفيف للصيف وأوقات التكييف، خامة بتهوّي.",
    pattern: "quilted",
    colors: [
      { name: "أبيض", hex: "#f4f2ed" },
      { name: "سماوي", hex: "#bcd0e0" },
      { name: "بيج", hex: "#e2d2b8" },
    ],
    sizes: ["160 × 220 سم", "220 × 240 سم"],
    specs: [
      { label: "الخامة", value: "مايكروفايبر" },
      { label: "الحشو", value: "فايبر 200 جم/م²" },
      { label: "الموسم", value: "صيفي" },
    ],
  },
  {
    slug: "queen-bride-set",
    code: "IMP-610",
    name: "طقم كوين للعروسة",
    category: "bride-sets",
    description: "باكدج فاخر بتطريز يدوي، فيه كل اللي محتاجاه أوضة النوم من أول يوم.",
    pattern: "damask",
    colors: [
      { name: "ذهبي", hex: "#c7a467" },
      { name: "فضي", hex: "#bfc1c6" },
      { name: "شامبين", hex: "#dcc7a3" },
    ],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "محتوى الباكدج", value: "مفرش 10 قطع + 3 ملايات + لحاف + بطانية" },
      { label: "الخامة", value: "جاكار مطرز" },
      { label: "التغليف", value: "شنطة هدايا فاخرة" },
    ],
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
