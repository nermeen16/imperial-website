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
  cover?: string; // صورة غلاف (كتالوج) بتظهر الأول، ومش بتتحسب لون
  sizes?: string[];
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
  bestSeller?: boolean; // بيظهر في سكشن «الأكثر طلبًا» في الرئيسية
  price?: number; // بالجنيه — بيظهر بس لو site.showPrices = true
  kids?: boolean;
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
    poster: "/collections/imperial-summer.webp", // صورة كارت الكولكشن
  },
];

export const categories: Category[] = [
  { slug: "comforters", name: "دفايات", description: "دفايات شتوي ناعمة ودافية بأطقم مخدات" },
  { slug: "coverlets", name: "كوفرتات", description: "كوفرتات مبطنة بأطقم مخدات متناسقة" },
  { slug: "bed-sets", name: "مفارش", description: "مفارش سرير كاملة كلاسيك ومودرن" },
  { slug: "sheets", name: "ملايات", description: "ملايات ناعمة بمقاسات مختلفة" },
  { slug: "blankets", name: "بطاطين", description: "بطاطين دافية وناعمة" },
  { slug: "quilts", name: "ألحفة", description: "ألحفة بحشو عالي الجودة" },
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
    bestSeller: true,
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
  ["berry", "مفرش بيري", "bed-sets", 2075],
  // TODO: سعر سيدرا مش في قائمة الأسعار
  ["sidra", "لحاف سيدرا", "quilts", 0],
  // TODO: أكدي نوع فالنتاين ولوكا (اتحطوا مؤقتًا في البطاطين)
  ["valentine", "فالنتاين", "blankets", 895],
  ["luka", "لوكا", "blankets", 960],
];

// ---- تفاصيل الموديلات اللي صورها وصلت ----
const img = (m: string, f: string) => `/products/${m}/${f}.webp`;
const details: Record<string, Partial<Product>> = {
  mahy: {
    nameEn: "MAHY",
    bestSeller: true,
    badge: "تطريز تركي",
    description:
      "طقم دفاية 4 قطع من قطيفة ناعمة جدًا، بكشكشة وتطريز دانتيل تركي على الأطراف وأكياس المخدات. موديل ماهي من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "روز", hex: "#c8616c", images: [img("mahy", "rose"), img("mahy", "rose-specs"), img("mahy", "rose-pillow")] }],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "محتوى الطقم", value: "4 قطع: كفر دفاية + 2 كيس مخدة + كيس مخدة طويل" },
      { label: "كفر الدفاية", value: "240 × 260 سم" },
      { label: "أكياس المخدات", value: "2 × (55 × 70 سم)" },
      { label: "كيس المخدة الطويل", value: "45 × 170 سم" },
      { label: "التطريز", value: "تطريز تركي (Turkish Embroidery)" },
    ],
  },
  elvira: {
    nameEn: "ELVIRA",
    bestSeller: true,
    badge: "تطريز تركي",
    description:
      "مفرش قطيفة بنقشة بارزة فخمة، وأطراف دانتيل مطرز تركي بشكل موجي — لمسة ملكية لأوضة العروسة. موديل ألفيرا من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "بينك", hex: "#d98aa8", images: [img("elvira", "pink")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بنقشة بارزة" },
      { label: "التطريز", value: "دانتيل تطريز تركي (Turkish Embroidery)" },
    ],
  },
  "natalia-brand-quilt": {
    nameEn: "BRAND",
    bestSeller: true,
    description:
      "لحاف قطيفة بنقشة أوراق بارزة، ناعم ودافي جدًا، بمقاس مميز وأكياس مخدات بنفس النقشة. متاح بخمس ألوان.",
    colors: [
      { name: "بيج", hex: "#b9a690", images: [img("brand", "beige")] },
      { name: "موف", hex: "#7d5a6b", images: [img("brand", "mauve")] },
      { name: "بني", hex: "#6e5645", images: [img("brand", "brown")] },
      { name: "زيتي", hex: "#6f7358", images: [img("brand", "olive")] },
      { name: "رمادي جرافيت", hex: "#4e535c", images: [img("brand", "graphite")] },
    ],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بنقشة أوراق بارزة" },
      { label: "المميزات", value: "مقاس مميز · تصميم فريد · دفا عالي" },
    ],
  },
  "pistache-quilt": {
    nameEn: "PISTAJ",
    cover: img("pistaj", "cover"),
    bestSeller: true,
    description:
      "طقم لحاف 4 قطع من فرو مضلّع ناعم جدًا (كوردروي فرو)، دافي وخفيف ومريح.",
    colors: [
      { name: "بينك", hex: "#dc9aa2", images: [img("pistaj", "pink")] },
      { name: "كريمي", hex: "#ece3d3", images: [img("pistaj", "cream")] },
      { name: "أوف وايت", hex: "#f4efe6", images: [img("pistaj", "offwhite")] },
      { name: "منت", hex: "#9fcfc3", images: [img("pistaj", "mint")] },
      { name: "رمادي", hex: "#a3abb6", images: [img("pistaj", "grey")] },
      { name: "لافندر", hex: "#a991b4", images: [img("pistaj", "lavender")] },
    ],
    sizes: ["240 × 260 سم"],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "محتوى الطقم", value: "4 قطع: كفر لحاف + 2 كيس مخدة + كوشن" },
      { label: "كفر اللحاف", value: "240 × 260 سم" },
      { label: "أكياس المخدات", value: "2 × (75 × 60 سم)" },
      { label: "الكوشن", value: "45 × 45 سم" },
    ],
  },
  // ---- ألوان مبدئية من صورة الكتالوج: هتتعدل لما توصل ألوان كل موديل ----
  acacia: {
    nameEn: "AKASIA",
    badge: "تطريز تركي",
    description:
      "مفرش قطيفة بنقشة أرابيسك بارزة، بأطراف دانتيل ورود مطرزة تطريز تركي على المفرش وأكياس المخدات. موديل أكاسيا من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "أحمر", hex: "#9b1b2a", images: [img("akasia", "red")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بنقشة أرابيسك بارزة" },
      { label: "التطريز", value: "دانتيل تطريز تركي (Turkish Embroidery)" },
    ],
  },
  sidra: {
    nameEn: "SIDRA",
    description:
      "طقم لحاف من فرو ناعم جدًا بتموجات بارزة بلونين، دافي وخفيف — بأكياس مخدات وكوشن بنفس الخامة. موديل سيدرا من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "أزرق رمادي", hex: "#7189a6", images: [img("sidra", "blue")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "فرو بتموجات بارزة (Waves)" },
      { label: "محتوى الطقم", value: "كفر + أكياس مخدات + كوشن" },
    ],
  },
  lily: {
    nameEn: "LILY",
    badge: "تطريز تركي",
    description:
      "دفاية قطيفة بخطوط طولية بارزة وورود مطرزة تطريز تركي على الطرف وأكياس المخدات. موديل لي لي من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "موف", hex: "#9a6b98", images: [img("lily", "lilac")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بخطوط بارزة" },
      { label: "التطريز", value: "ورود تطريز تركي (Turkish Embroidery)" },
    ],
  },
  marsilia: {
    nameEn: "MARSILIA",
    badge: "تطريز تركي",
    description:
      "دفاية قطيفة ناعمة بكشكشة على الأطراف ودانتيل ورود مطرز تطريز تركي، وأكياس مخدات بنفس الكشكشة. موديل مارسيليا من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "أخضر فستقي", hex: "#a7b484", images: [img("marsilia", "sage")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة ناعمة" },
      { label: "التطريز", value: "كشكشة + دانتيل تطريز تركي (Turkish Embroidery)" },
    ],
  },
  berry: {
    nameEn: "BERRY",
    description:
      "مفرش قطيفة بنقشة بارزة وأطراف دانتيل موجي، بأكياس مخدات وكوشن بنفس النقشة — ناعم ودافي. موديل بيري من كولكشن ناتاليا شتا 2027.",
    colors: [{ name: "بيري", hex: "#b0548a", images: [img("berry", "berry")] }],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة بنقشة بارزة" },
      { label: "الأطراف", value: "دانتيل موجي" },
    ],
  },
  galaxy: {
    nameEn: "GALAXY",
    description:
      "دفاية قطيفة ناعمة بإطار أبيض مطرز بنقشة رقيقة على الطرف وأكياس المخدات — شكل مودرن وهادي. موديل جالاكسي من كولكشن ناتاليا شتا 2027.",
    colors: [
      { name: "لبني", hex: "#5ea6df", images: [img("galaxy", "sky"), img("galaxy", "sky-room")] },
      { name: "بينك", hex: "#e7a6d6", images: [img("galaxy", "pink")] },
      { name: "روز", hex: "#c97f8f", images: [img("galaxy", "rose")] },
      { name: "رمادي أزرق", hex: "#7f8ca6", images: [img("galaxy", "greyblue")] },
      { name: "أخضر فستقي", hex: "#b4c79a", images: [img("galaxy", "sage")] },
    ],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الخامة", value: "قطيفة ناعمة" },
      { label: "التصميم", value: "إطار أبيض مطرز" },
    ],
  },
};

for (const [slug, name, category, price, kids] of pending) {
  const extra = details[slug];
  products.push({
    slug,
    name,
    line: "natalia",
    category,
    price: price || undefined,
    kids,
    description: `${name} من كولكشن ناتاليا شتا 2027${kids ? " — تصميم مخصوص للأطفال" : ""}. الصور والألوان بتنزل قريب، وتقدري تطلبي تفاصيله دلوقتي على الواتساب.`,
    colors: [],
    specs: [
      { label: "الكولكشن", value: "ناتاليا — شتا 2027" },
      { label: "الموسم", value: "شتوي" },
      ...(kids ? [{ label: "مناسب لـ", value: "الأطفال" }] : []),
    ],
    badge: kids ? "أطفال" : undefined,
    ...extra,
  });
}

// الموديلات اللي ليها صور تظهر الأول
products.sort((a, b) => Number(b.colors.length > 0) - Number(a.colors.length > 0));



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
// designed: صورة متصممة والكلام جوّاها — بتتعرض كاملة من غير كلام فوقها، والسلايد كله لينك
export type Slide = { image: string; focus?: string; eyebrow: string; title: string; text: string; cta: string; href: string; designed?: boolean; mobileOnly?: boolean; imageDesktop?: string; bg?: string; withButton?: boolean };
export const heroSlides: Slide[] = [
  {
    image: "/banners/products-hero-b.webp",
    imageDesktop: "/banners/products-hero-desktop.webp", // نسخة الكمبيوتر
    designed: true,
    eyebrow: "منتجات امبريال",
    title: "كل المنتجات",
    text: "اختاري الكولكشن والقسم، ودوسي على أي موديل عشان تشوفي ألوانه ومواصفاته.",
    cta: "كل المنتجات",
    href: "/products",
  },
  {
    image: "/banners/newyear-mobile.webp",
    imageDesktop: "/banners/newyear-desktop.webp",
    designed: true,
    bg: "#ece5da",
    eyebrow: "2027",
    title: "Happy New Year 2027 — ناتاليا وامبريال",
    text: "",
    cta: "كل المنتجات",
    href: "/products",
  },
  {
    image: "/banners/mahy-slide.webp",
    designed: true,
    withButton: true, // ضل + زرار من غير كلام
    bg: "#ede7e2",
    eyebrow: "ناتاليا · شتا 2027",
    title: "دفاية ماهي",
    text: "",
    cta: "شوفي ماهي",
    href: "/products/mahy",
  },
  {
    image: "/collections/natalia-winter.webp",
    focus: "50% 72%",
    eyebrow: "ناتاليا · شتا 2027",
    title: "دفا يدوم.. وفخامة في كل تفصيلة",
    text: "كولكشن الشتا الجديد من امبريال: دفايات وألحفة ومفارش بقطيفة ناعمة ونقشات بارزة.",
    cta: "اكتشفي ناتاليا",
    href: "/collections/natalia",
  },
  {
    image: "/products/mahy/rose.webp",
    focus: "50% 32%",
    eyebrow: "تطريز تركي · شتا 2027",
    title: "ماهي.. نعومة القطيفة بلمسة دانتيل",
    text: "طقم 4 قطع بكشكشة وتطريز تركي على الأطراف وأكياس المخدات.",
    cta: "شوفي ماهي",
    href: "/products/mahy",
  },
  {
    image: "/products/elvira/pink.webp",
    focus: "50% 55%",
    eyebrow: "لأوضة العروسة",
    title: "ألفيرا.. فخامة النقشة البارزة",
    text: "مفرش بنقشة بارزة وأطراف دانتيل مطرز تركي بشكل موجي.",
    cta: "شوفي ألفيرا",
    href: "/products/elvira",
  },
  {
    image: "/products/brand/mauve.webp",
    focus: "50% 40%",
    eyebrow: "مقاس مميز · دفا عالي",
    title: "لحاف براند.. بخمس ألوان",
    text: "قطيفة بنقشة أوراق بارزة: بيج، موف، بني، زيتي ورمادي جرافيت.",
    cta: "اختاري لونك",
    href: "/products/natalia-brand-quilt",
  },
  {
    image: "/products/dolly/lavender.webp",
    focus: "65% 36%",
    eyebrow: "موديل الموسم",
    title: "دفاية دوللي.. بخمس ألوان",
    text: "كحلي، لافندر، سيلفر، موكا، ورمادي × برونزي — اختاري لونك واطلبيه على الواتساب.",
    cta: "شوفي الألوان",
    href: "/products/dolly",
  },
  {
    image: "/products/pistaj/pink.webp",
    focus: "55% 55%",
    eyebrow: "طقم 4 قطع",
    title: "بيستاج.. فرو مضلّع ناعم ودافي",
    text: "كفر لحاف 240 × 260 مع مخدتين وكوشن.",
    cta: "شوفي بيستاج",
    href: "/products/pistache-quilt",
  },
  {
    image: "/products/dolly/charcoal.webp",
    focus: "65% 36%",
    eyebrow: "تصميم خاص للعروسة",
    title: "عندك موديل في دماغك؟ احنا نعملهولك",
    text: "ابعتي صورة الموديل واسم التاجر، وهنجهزه ونبلغ التاجر بالسعر والميعاد.",
    cta: "اطلبي تصميمك",
    href: "/contact#custom",
  },
];
