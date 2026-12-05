// تجار امبريال — لإضافة تاجر: ضيفي عنصر جديد في dealers
// phones: أرقام موبايل (01xxxxxxxxx) أو أرضي، أول موبايل هو اللي بيتبعت عليه الواتساب
// lat/lng: مكان تقريبي (وسط المدينة أو المنطقة) — بيستخدم بس لترتيب «الأقرب ليكي»

export type Branch = {
  governorate: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  phones?: string[]; // لو الفرع له أرقام مختلفة عن التاجر
};

export type Dealer = {
  id: string;
  name: string;
  phones: string[];
  facebook?: string;
  branches: Branch[];
};

// إحداثيات تقريبية للمدن والمناطق
const P = {
  mahalla: [30.9697, 31.1669],
  mahallaTanta: [30.9235, 31.0905],
  mahallaRing: [30.9790, 31.1930],
  mahallaMansoura: [30.9950, 31.2350],
  abuAli: [30.9820, 31.2010],
  minya: [28.0871, 30.7618],
  darrasa: [30.0480, 31.2650],
  mousky: [30.0505, 31.2570],
  ghoureya: [30.0457, 31.2600],
  shobra: [30.0720, 31.2450],
  zeitoun: [30.1130, 31.3130],
  warraq: [30.0960, 31.2100],
  kerdasa: [30.0330, 31.1100],
  october: [29.9720, 30.9440],
  suez: [29.9668, 32.5498],
  ashmoun: [30.3300, 30.9800],
  zagazig: [30.5877, 31.5020],
  minyaQamh: [30.5150, 31.3480],
  alexRing: [31.1680, 29.9330],
  moharramBek: [31.1930, 29.9180],
  sidiBishr: [31.2565, 29.9894],
  bacchus: [31.2360, 29.9800],
  amreya: [31.0300, 29.8000],
  hammam: [30.8370, 29.3900],
  kafrDawar: [31.1340, 30.1290],
  damanhour: [31.0341, 30.4682],
  abuHomos: [31.0920, 30.3140],
  rahmaniya: [31.1080, 30.6380],
  komOmbo: [24.4100, 32.9300],
  mansoura: [31.0409, 31.3785],
  talkha: [31.0530, 31.3750],
  baniEbeid: [30.9950, 31.6400],
  damietta: [31.4300, 31.7900],
  baniSuef: [29.0661, 31.0994],
  fayoum: [29.3084, 30.8428],
  qantara: [30.8550, 32.3100],
} as const;

const b = (governorate: string, city: string, address: string, at: readonly [number, number], ...phones: string[]): Branch => ({
  governorate, city, address, lat: at[0], lng: at[1], phones: phones.length ? phones : undefined,
});

const G = "الغربية", MH = "المحلة الكبرى";

export const dealers: Dealer[] = [
  // ===== الغربية — المحلة الكبرى =====
  { id: "mecca-mall", name: "مول مكة", phones: ["01225055998"], facebook: "https://www.facebook.com/share/etNqqgs8TFuVMpG7/",
    branches: [b(G, MH, "طريق المحلة–طنطا الكيلو 6، أمام بنزينة دهب بجوار قاعة بلازا", P.mahallaTanta)] },
  // الرقم المبعوت (0100993658) ناقص رقم — مستني الرقم الصح
  { id: "hazem-elsherbiny", name: "حازم الشربيني للمفروشات", phones: [], facebook: "https://www.facebook.com/share/otf3wBFPP9GMCQz5/",
    branches: [b(G, MH, "شارع الجيش، أمام بنك فيصل الإسلامي", P.mahalla)] },
  { id: "elasbany", name: "الإسباني للمفروشات", phones: ["01066153258"], facebook: "https://www.facebook.com/share/xeRYSTQLK3rTGcEQ/",
    branches: [
      b(G, MH, "فرع المول: طريق المحلة–طنطا الكيلو 7", P.mahallaTanta),
      b(G, MH, "شارع البحر، بجوار بنك فيصل", P.mahalla),
    ] },
  { id: "elmaddah", name: "المداح للمفروشات", phones: ["01028201311"], facebook: "https://www.facebook.com/elmaddahBedlinen",
    branches: [b(G, MH, "شارع الخديوي توفيق، متفرع من شارع البحر", P.mahalla)] },
  { id: "amigo-eldahan", name: "أميجو والدهان للمفروشات", phones: ["01101303232"], facebook: "https://www.facebook.com/amigo.eldahan1",
    branches: [b(G, MH, "شارع البحر، أول العباسي القديم", P.mahalla)] },
  { id: "kamal-ahmed", name: "كمال أحمد للمفروشات", phones: ["01110111057", "0402232140"], facebook: "https://www.facebook.com/kamal.ahmed.textile",
    branches: [b(G, MH, "شارع ناصر، خلف مسجد الحنفي", P.mahalla)] },
  { id: "elhussam", name: "مول الحسام", phones: ["01015381053", "01069059532"], facebook: "https://www.facebook.com/mallAlhussam2",
    branches: [b(G, MH, "شارع الحنفي، بجوار مسجد الحنفي", P.mahalla)] },
  // الرقم التاني المبعوت (010100099693) فيه رقم زيادة
  { id: "om-elsaad", name: "أم السعد", phones: ["01208876729"], facebook: "https://www.facebook.com/omsaadFurniture",
    branches: [
      b(G, MH, "المول: الطريق الدائري، بعد شركة أجياد بـ 1000 متر", P.mahallaRing),
      b(G, MH, "المعرض: شارع نعمان الأعصر خلف مسجد اليماني (سوق الجمعة)", P.mahalla),
    ] },
  { id: "elkady", name: "سنتر القاضي للمفروشات", phones: ["01091727715"], facebook: "https://www.facebook.com/elkadytextile",
    branches: [b(G, MH, "شارع ناصر خلف مسجد الحنفي، أمام ثلاجة الحلو", P.mahalla)] },
  { id: "elsadany", name: "مول السعدني للمفروشات", phones: ["01097730579", "01015908083"], facebook: "https://www.facebook.com/elsadany2090",
    branches: [
      b(G, MH, "طريق المحلة–طنطا، بجوار قرية الميريلاند", P.mahallaTanta),
      b(G, MH, "الشون، أمام قسم تاني المحلة", P.mahalla),
    ] },
  { id: "eltawaman", name: "سنتر التوأمان للمفروشات", phones: ["01127945973", "01120078180", "01150308903"], facebook: "https://www.facebook.com/profile.php?id=100070761102419",
    branches: [
      b(G, MH, "الروضة، بجوار مسجد الروضة", P.mahalla, "01127945973"),
      b("السويس", "السويس", "شارع أحمد عرابي، الأربعين، بجوار مسجد سيد البدوي", P.suez, "01120078180"),
      b("الجيزة", "كرداسة", "شارع الحصوية، بجوار شركة المكاوي للأجهزة الكهربائية", P.kerdasa, "01150308903"),
    ] },
  { id: "elnagar", name: "مول النجار للمفروشات", phones: ["01080624013"], facebook: "https://www.facebook.com/Elnagarmallma7alla",
    branches: [
      b(G, MH, "المول: طريق المحلة–طنطا، بجوار قاعة الجزيرة أمام صفط تراب", P.mahallaTanta),
      b(G, MH, "طريق المحلة–طنطا، أمام مزلقان عياش", P.mahallaTanta),
      b(G, MH, "شارع البحر، بنزايون، أعلى صيدلية ماري", P.mahalla),
      b(G, MH, "شارع السوق العباسي القديم، أمام شركة المسلم", P.mahalla),
    ] },
  { id: "elmassa", name: "مول الماسة للمفروشات", phones: ["01000480562"], facebook: "https://www.facebook.com/Elmassamall",
    branches: [b(G, MH, "طريق المحلة–طنطا الكيلو 7، أمام مدخل الهياتم", P.mahallaTanta)] },
  { id: "zaghloul-elhelw", name: "محمد زغلول الحلو للمفروشات", phones: ["01063953778", "0402241089"], facebook: "https://www.facebook.com/elhelwforbeddings",
    branches: [
      b(G, MH, "سنتر الحاج محمد الحلو، شارع ناصر خلف مسجد الحنفي أمام سنتر بدر", P.mahalla),
      b(G, MH, "شارع سركيس، بجوار ملعب النني ومعرض المجد للسيارات", P.mahalla),
    ] },
  { id: "hesham-elhelw", name: "هشام الحلو للمفروشات", phones: ["01050050929"], facebook: "https://www.facebook.com/heshamelhelw4",
    branches: [
      b(G, MH, "الفرع الرئيسي: الحنفي، خلف مسجد الحنفي", P.mahalla),
      b(G, MH, "طريق المحلة–طنطا، أمام قرية الهياتم", P.mahallaTanta),
      b(G, MH, "طريق المنصورة–المحلة، أمام قرية كفر حسان", P.mahallaMansoura),
    ] },
  { id: "badr-mahalla", name: "مول بدر المحلة للمفروشات", phones: ["01030933095", "0402438837"], facebook: "https://www.facebook.com/BadrMahallaMall",
    branches: [b(G, MH, "محلة أبو علي", P.abuAli)] },
  { id: "elsayad", name: "الصياد للمفروشات الراقية", phones: ["01099718821"], facebook: "https://www.facebook.com/profile.php?id=100090497215202",
    branches: [b(G, MH, "شارع نعمان الأعصر، خلف مسجد اليماني", P.mahalla)] },
  { id: "adel-elbakry", name: "عادل البقري للمفروشات", phones: ["01018209345"], facebook: "https://www.facebook.com/profile.php?id=100089704659111",
    branches: [b(G, MH, "المنطقة الصناعية، أمام جمعية الغزل", P.mahalla)] },
  { id: "reda-elkelany", name: "مول رضا الكيلاني للمفروشات", phones: ["01200559304", "01228592387"], facebook: "https://www.facebook.com/elkelanymall",
    branches: [b(G, MH, "طريق المحلة–المنصورة الدائري، مقابل عادل الخفة للسيراميك قبل كوبري المرور اتجاه أبو علي، بجوار كافيه لادولشي فيتا", P.mahallaRing)] },
  { id: "ferial", name: "مؤسسة فريال للمفروشات الراقية", phones: ["01140087821", "01020922787"], facebook: "https://www.facebook.com/ferialshokrye",
    branches: [b(G, MH, "الطريق الدائري، بجوار مطعم أمواج", P.mahallaRing)] },
  { id: "selim-mall", name: "سليم مول", phones: ["01275990475", "01503554559", "0224308922"], facebook: "https://www.facebook.com/profile.php?id=100094403396708",
    branches: [
      b(G, MH, "اليماني، محطة شقاوة", P.mahalla),
      b("القاهرة", "شبرا مصر", "شارع شيكولاني متفرع من شارع الترعة، بجوار محطة مترو مسرة", P.shobra),
    ] },

  // ===== القاهرة والجيزة =====
  { id: "dahab", name: "دهب للمفروشات – يحيى الحناوي", phones: ["01026699761"], facebook: "https://www.facebook.com/dahabegypt.net",
    branches: [b("القاهرة", "الدراسة", "9 شارع المنصورية، طريق صلاح سالم، خلف دار الإفتاء المصرية", P.darrasa)] },
  { id: "elgawhara", name: "الجوهرة للمفروشات – أحمد رفعت", phones: ["01113130308"], facebook: "https://www.facebook.com/JawharaEG",
    branches: [b("القاهرة", "الموسكي", "حمام التلات، سنتر الكامل، الدور التاني", P.mousky)] },
  { id: "panorama-elhenawy", name: "بانوراما الحناوي", phones: ["01025155388"], facebook: "https://www.facebook.com/profile.php?id=100069787091781",
    branches: [b("القاهرة", "الدراسة", "8 ب شارع برج الظفر، المنصورية، بجوار مستشفى الحسين أمام معمل المختبر", P.darrasa)] },
  { id: "abu-amar", name: "أبو قمر للمفروشات الراقية", phones: ["01271111046", "0227861357"], facebook: "https://www.facebook.com/profile.php?id=100063954671807",
    branches: [b("القاهرة", "الأزهر", "98 شارع الأزهر، الدراسة، أمام المعسكر", P.darrasa)] },
  { id: "bakha", name: "بخة للمفروشات", phones: ["01159664801", "01159664819", "01159664729", "01153760088"], facebook: "https://www.facebook.com/bakhatextiles",
    branches: [
      b("المنوفية", "أشمون", "بوهة شطانوف", P.ashmoun),
      b("الجيزة", "الوراق", "خلف الحي الجديد، بجوار شركة الغاز", P.warraq),
      b("القاهرة", "الغورية", "أول مدخل شمال", P.ghoureya),
      b("الشرقية", "الزقازيق", "مول الداون تاون، عمر أفندي", P.zagazig),
    ] },
  { id: "elahram-center", name: "سنتر الأهرام", phones: ["0225121261"],
    branches: [b("القاهرة", "الغورية", "36 شارع الغورية", P.ghoureya)] },
  // الأرضي المبعوت (02235426971) فيه رقم زيادة
  { id: "elnour", name: "شركة النور للمفروشات", phones: ["01154898932"], facebook: "https://www.facebook.com/profile.php?id=61560355084074",
    branches: [b("الجيزة", "الوراق", "الموقف الجديد، بجوار مؤسسة يمن الخيرية", P.warraq)] },
  { id: "elmekawy", name: "المكاوي للمفروشات", phones: ["01144272739", "01144272763", "0226363502", "0226363504", "0502755999"], facebook: "https://www.facebook.com/ElMekawyTextile",
    branches: [
      b("القاهرة", "حلمية الزيتون", "شارع سليم الأول، بعد عمر أفندي أمام أكتف", P.zeitoun, "0226363502", "0226363504"),
      b("الدقهلية", "المنصورة", "مول المنصورة: آخر المشاية، بجوار معرض ومخازن عوض سراج", P.mansoura, "01144272739", "01144272763", "0502755999"),
      b("الدقهلية", "المنصورة", "شارع العباسي العمومي، بعد حلواني أحمد أمين بـ 3 عمارات", P.mansoura, "01144272739", "01144272763", "0502755999"),
    ] },
  { id: "elhadeer", name: "الهدير للمفروشات الجملة", phones: ["01094056017"], facebook: "https://www.facebook.com/galleryelhadeer",
    branches: [b("الجيزة", "6 أكتوبر", "الحصري، المحور المركزي، برج رقم 6 بعد مسجد الحصري، بجوار غطاطي للإطارات", P.october)] },

  // ===== الشرقية =====
  { id: "elfares", name: "سنتر الفارس لأرقى المفروشات", phones: ["01113887400"], facebook: "https://www.facebook.com/share/1ATfMhaBqe/",
    branches: [
      b("الشرقية", "منيا القمح", "ميامي، سنتر الفارس", P.minyaQamh),
      b("الشرقية", "منيا القمح", "شارع نصر مسعود، أمام سنتر زهران", P.minyaQamh),
    ] },
  { id: "osama-mall", name: "مول أسامة للملابس الجاهزة والمفروشات", phones: ["01063585095"], facebook: "https://www.facebook.com/share/1HPNQoCG8H/",
    branches: [b("الشرقية", "الشرقية", "الجمهورية، بجوار مصنع حمص", P.zagazig)] },

  // ===== الإسكندرية والبحيرة ومطروح =====
  { id: "lamey", name: "لمعي جراند مول", phones: ["01208888195", "01008888195", "01118888195"], facebook: "https://www.facebook.com/grandmalllamey",
    branches: [
      b("الإسكندرية", "الطريق الدائري", "جراند مول الدائري: الطريق الدائري 3 كيلو بعد كارفور سيتي سنتر، يمين الداون تاون بعد المدرسة", P.alexRing),
      b("الإسكندرية", "محرم بك", "جراند مول إيزيس: 21 شارع إيزيس", P.moharramBek),
    ] },
  { id: "marina-center", name: "سنتر مارينا", phones: ["01222252532"], facebook: "https://www.facebook.com/CenterMarinaOfficial",
    branches: [b("الإسكندرية", "سيدي بشر", "30 شارع سيدي بشر قبلي، بجوار مستشفى النيل", P.sidiBishr)] },
  { id: "ahmed-akl", name: "أحمد عقل للمفروشات", phones: ["01557752313"], facebook: "https://www.facebook.com/AhmedAklCompany",
    branches: [
      b("الإسكندرية", "العامرية", "شارع مسجد الشرقاوي، أمام مكتب التموين", P.amreya),
      b("مطروح", "الحمام", "شارع عمارة أنور", P.hammam),
    ] },
  { id: "awlad-hamouda", name: "مول أولاد حمودة", phones: ["01201717270"], facebook: "https://www.facebook.com/awladhamoda.eg",
    branches: [b("الإسكندرية", "باكوس", "شارع محطة السوق", P.bacchus)] },
  { id: "ahmed-elsayed-abdelrahim", name: "مؤسسة أحمد السيد عبد الرحيم للمفروشات", phones: ["01060640427"], facebook: "https://www.facebook.com/profile.php?id=100063744054641",
    branches: [b("البحيرة", "كفر الدوار", "المدخل الجديد، بجوار فتح الله ماركت", P.kafrDawar)] },
  { id: "abu-eldahab", name: "مول أبو الدهب للمفروشات", phones: ["01503140311", "0453140311"], facebook: "https://www.facebook.com/profile.php?id=100083026882136",
    branches: [b("البحيرة", "دمنهور", "شارع المعهد الديني", P.damanhour)] },
  { id: "elasdekaa", name: "الأصدقاء للمفروشات", phones: ["01228434942", "01204641255", "01111991786"], facebook: "https://www.facebook.com/groups/235672503652955/",
    branches: [
      b("البحيرة", "أبو حمص", "مساكن الإرشاد، الموقف الجديد", P.abuHomos),
      b("البحيرة", "أبو حمص", "شارع السخاوي، بجوار برو جم", P.abuHomos),
    ] },
  { id: "saloma", name: "سلومة للمفروشات الراقية", phones: ["01000626939", "01003699665", "01003624488", "01000465537"], facebook: "https://www.facebook.com/SalomaGroup0",
    branches: [
      b("البحيرة", "دمنهور", "شارع السوسي، متفرع من 23 يوليو", P.damanhour),
      b("البحيرة", "الرحمانية", "طريق دمنهور، خلف مبنى الطريقة المحمدية", P.rahmaniya),
      b("البحيرة", "دمنهور", "شارع الجيش، بجوار مستشفى النيل", P.damanhour),
      b("البحيرة", "دمنهور", "شارع سعد زغلول، ممر سلومة التجاري", P.damanhour),
    ] },
  { id: "elasdekaa-distribution", name: "شركة الأصدقاء لتوزيع المفروشات", phones: ["01019815239"], facebook: "https://www.facebook.com/share/16SgaoMT2s/",
    branches: [b("البحيرة", "كفر الدوار", "منشية النصر، مدخل قرية عرفة", P.kafrDawar)] },

  // ===== الدقهلية ودمياط =====
  { id: "eltantawy", name: "الطنطاوي", phones: ["01555505545", "01555048452", "01555148450"], facebook: "https://www.facebook.com/galleryeltantawy",
    branches: [b("الدقهلية", "طلخا", "خلف مكسيم", P.talkha)] },
  { id: "ahmed-abdelrahim", name: "مفروشات أحمد عبد الرحيم", phones: ["01009791371"], facebook: "https://www.facebook.com/Ahmed.Abd.Elrheem.textile",
    branches: [b("الدقهلية", "المنصورة", "شارع سوق التجار من شارع بورسعيد، بجوار النبراوي", P.mansoura)] },
  { id: "elbassyoni", name: "مفروشات البسيوني", phones: ["01099666750"], facebook: "https://www.facebook.com/Mafroshat.Elbassyoni",
    branches: [
      b("الدقهلية", "المنصورة", "شارع الجيش، بجوار سيراميك ربيع والبنك الأهلي", P.mansoura),
      b("دمياط", "دمياط الجديدة", "السنانية، أمام موقف دمياط الجديدة", P.damietta),
    ] },
  { id: "elezz", name: "شركة العز للمفروشات", phones: ["01000117563"], facebook: "https://www.facebook.com/ElEzz.1111",
    branches: [b("الدقهلية", "المنصورة", "شارع العباسي بجوار عوض سراج — والمعرض جنب المحل: عمارة مقلاش الدور التاني", P.mansoura)] },
  { id: "ahmed-shalaby", name: "أحمد شلبي للمفروشات الحديثة", phones: ["01116298977"], facebook: "https://www.facebook.com/share/1953ebNinJ/",
    branches: [b("الدقهلية", "بني عبيد", "شارع شبرا", P.baniEbeid)] },
  { id: "elsayed-saleh", name: "مؤسسة السيد صالح للمفروشات", phones: ["01115502290"], facebook: "https://www.facebook.com/Elsayed.saleh.org",
    branches: [b("الدقهلية", "المنصورة", "شارع بورسعيد، سوق التجار، بجوار مسجد إدريس", P.mansoura)] },

  // ===== باقي المحافظات =====
  { id: "eltayseer", name: "التيسير للمفروشات", phones: ["01118673767", "01014466454", "01009652650", "01158055817"], facebook: "https://www.facebook.com/profile.php?id=100082070097995",
    branches: [b("المنيا", "المنيا", "تلة، مدخل كوبري صالح، بجوار البنزينة", P.minya)] },
  { id: "karaneesh", name: "ساحة عروض كرانيش", phones: ["01014519789"], facebook: "https://www.facebook.com/share/18xoj4g7p9/",
    branches: [b("بني سويف", "بني سويف", "الأزهري، أمام مدرسة الصفوة، خلف الليثي للأثاث المكتبي", P.baniSuef)] },
  { id: "black-horse", name: "Black Horse", phones: ["01000221333"], facebook: "https://www.facebook.com/Blackhorsemodernfurnishings",
    branches: [b("الفيوم", "الفيوم", "ميدان الشيخ سالم، شارع الفوال، بعد عويس للمشويات", P.fayoum)] },
  { id: "abu-ragab", name: "محلات أبو رجب للمفروشات", phones: ["01000226762"], facebook: "https://www.facebook.com/profile.php?id=100086360137325",
    branches: [b("الإسماعيلية", "القنطرة غرب", "شارع التحرير، خلف عمارة سكر", P.qantara)] },
  { id: "elbeit-elturky", name: "معرض البيت التركي تجهيزات العرايس", phones: ["01033445373", "01111447048"],
    branches: [b("أسوان", "كوم أمبو", "دراو", P.komOmbo)] },
];

// ترتيب المحافظات في القايمة: الأكتر تجار الأول
export const governorates = (() => {
  const count = new Map<string, number>();
  for (const d of dealers) for (const g of new Set(d.branches.map((x) => x.governorate))) count.set(g, (count.get(g) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ name, count: n }));
})();

export const isMobile = (p: string) => /^01[0125]\d{8}$/.test(p);
export const whatsappOf = (d: Dealer) => d.phones.find(isMobile);
