// ============================================================
//  إرسال الطلبات — المرحلة الأولى (فرونت بس)
//  TODO (مرحلة الباك إند): ابعتي البيانات لـ API route
//  (مثلًا src/app/api/custom-request/route.ts) يحفظها في قاعدة بيانات
//  ويرفع الصور على Vercel Blob ويبعت إيميل/واتساب للإدارة.
// ============================================================

export type CustomRequest = {
  name: string;
  phone: string;
  governorate: string;
  category: string;
  model: string;
  color: string;
  size: string;
  dealer: string;
  notes: string;
  images: File[];
};

export async function submitCustomRequest(data: CustomRequest): Promise<{ ok: true; ref: string }> {
  // مؤقتًا: بنحاكي الإرسال
  await new Promise((r) => setTimeout(r, 900));
  console.info("custom request (not sent yet — backend pending)", { ...data, images: data.images.map((f) => f.name) });
  const ref = "IMP-" + Date.now().toString().slice(-6);
  return { ok: true, ref };
}
