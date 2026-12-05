// إعدادات عامة للموقع — غيّري الأرقام واللينكات هنا
export const site = {
  name: "امبريال",
  nameEn: "IMPERIAL",
  // دومين الموقع بعد الرفع على Vercel
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://imperial-website-ten.vercel.app",
  tagline: "Luxury in every detail — since 1983",
  description:
    "امبريال للمفروشات منذ 1983: كوفرتات، مفارش، ملايات، بطاطين ولحافات — كل اللي العروسة محتاجاه، متاح عند تجارنا في كل المحافظات.",
  // رقم الواتساب بالصيغة الدولية بدون + أو مسافات
  whatsapp: "201111850006",
  phone: "+20 111 185 0006",
  // سيبيه فاضي لحد ما يبقى فيه إيميل رسمي — مش هيظهر على الموقع
  email: "",
  address: "المحلة الكبرى – ميدان الزراعة – المستشار، شارع الغزلاوي",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("شارع الغزلاوي، ميدان الزراعة، المحلة الكبرى، الغربية، مصر"),
  // إظهار الأسعار على الموقع (الأسعار متسجلة في data.ts)
  showPrices: false,
  social: {
    facebook: "https://www.facebook.com/imperialbed",
    instagram: "https://www.instagram.com/imperial.eg1",
  },
};

export function whatsappLink(message: string, number: string = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/collections/natalia", label: "ناتاليا · شتوي" },
  { href: "/collections/imperial", label: "امبريال · صيفي" },
  { href: "/products", label: "كل المنتجات" },
  { href: "/design-room", label: "صمّمي أوضتك" },
  { href: "/where-to-buy", label: "أقرب تاجر" },
  { href: "/traders", label: "للتجار" },
  { href: "/contact", label: "تصميم خاص" },
];

export function formatPrice(n: number) {
  return `${n.toLocaleString("en-US")} ج.م`;
}
