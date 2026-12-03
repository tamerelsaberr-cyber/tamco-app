export type RegionKey = "all" | "damietta" | "egypt" | "gulf" | "europe" | "international";

export interface ShowroomZone {
  id: string;
  title: string;
  titleEn?: string;
  image: string;
  description: string;
  descriptionEn?: string;
  woodDetails: string;
  woodDetailsEn?: string;
}

export interface PaidAd {
  id: string;
  showroomName: string;
  showroomNameEn?: string;
  city: string;
  cityEn?: string;
  country: string;
  countryEn?: string;
  region: Exclude<RegionKey, "all">;
  headline: string;
  headlineEn?: string;
  offerTag: string;
  offerTagEn?: string;
  coverImage: string;
  isLiveNow: boolean;
  liveFeePi: number;
  zones: ShowroomZone[];
}

export const REGION_TABS: { id: RegionKey; label: string; labelEn: string }[] = [
  { id: "all", label: "الكل", labelEn: "All" },
  { id: "damietta", label: "دمياط", labelEn: "Damietta" },
  { id: "egypt", label: "مصر", labelEn: "Egypt" },
  { id: "gulf", label: "الخليج", labelEn: "Gulf" },
  { id: "europe", label: "أوروبا", labelEn: "Europe" },
  { id: "international", label: "دولي", labelEn: "International" },
];

export const COUNTRIES_LIST = [
  "مصر",
  "السعودية",
  "الإمارات",
  "الكويت",
  "قطر",
  "سلطنة عمان",
  "البحرين",
  "الأردن",
  "ألمانيا",
  "إيطاليا",
  "فرنسا",
  "تركيا",
  "الولايات المتحدة",
  "كندا",
];

export const AD_SLOTS = [
  { id: "slot-week", label: "لوحة أسبوعية", labelEn: "Weekly Slot", pricePer: 0.001, usd: "$314" },
  { id: "slot-month", label: "لوحة شهرية VIP", labelEn: "VIP Monthly Slot", pricePer: 0.003, usd: "$942" },
];

export const INITIAL_SHOWROOMS: PaidAd[] = [
  {
    id: "ad-damietta-01",
    showroomName: "معارض دمياط الملكية للأثاث",
    showroomNameEn: "Damietta Royal Furniture Showrooms",
    city: "دمياط",
    cityEn: "Damietta",
    country: "مصر",
    countryEn: "Egypt",
    region: "damietta",
    headline: "أرقى غرف النوم والصالونات المودرن والكلاسيك من قلب دمياط بخصم حصري",
    headlineEn: "Finest modern & classic bedrooms and salons from the heart of Damietta with exclusive discounts",
    offerTag: "راعي رسمي • بث لايف",
    offerTagEn: "Official Sponsor • Live Stream",
    coverImage: "/images/classic-sofa.jpg",
    isLiveNow: true,
    liveFeePi: 0.0005,
    zones: [
      {
        id: "z-1",
        title: "صالة الصالونات والانتريهات",
        titleEn: "Salons & Living Rooms Hall",
        image: "/images/classic-sofa.jpg",
        description: "أطقم صالونات كلاسيك ومودرن من خشب الزان الأحمر المجفف وتنجيد كتان فاخر.",
        descriptionEn: "Classic and modern salon sets crafted from kiln-dried red beech wood with luxury linen upholstery.",
        woodDetails: "زان أحمر طبيعي • دهان أستر • ضمان 10 سنوات",
        woodDetailsEn: "Natural Red Beech • Ester Finish • 10-Year Warranty",
      },
      {
        id: "z-2",
        title: "جناح غرف السفرة",
        titleEn: "Dining Rooms Pavilion",
        image: "/images/dining-table.jpg",
        description: "طاولات طعام من خشب الجوز الطبيعي مع 6 و8 كراسي بتشطيب إيطالي مقاوم للخدش.",
        descriptionEn: "Natural walnut dining tables with 6 and 8 chairs in scratch-resistant Italian finish.",
        woodDetails: "خشب جوز طبيعي • مقاسات مخصصة حسب الطلب",
        woodDetailsEn: "Natural Walnut Wood • Custom Dimensions",
      },
      {
        id: "z-3",
        title: "قسم غرف النوم والدريسنج",
        titleEn: "Bedrooms & Dressing Section",
        image: "/images/wardrobe.jpg",
        description: "غرف نوم كاملة وخزائن ملابس بتقسيمات ذكية وإكسسوارات سوفت كلوز.",
        descriptionEn: "Complete bedroom sets and wardrobes with smart organization and soft-close hardware.",
        woodDetails: "كونتر أرو طبيعي • دهان دوكو مطفي",
        woodDetailsEn: "Natural Oak Plywood • Matte Duco Finish",
      },
    ],
  },
  {
    id: "ad-cairo-02",
    showroomName: "النخبة للديكور والأثاث المكتبي",
    showroomNameEn: "Elite Decor & Office Furniture",
    city: "القاهرة",
    cityEn: "Cairo",
    country: "مصر",
    countryEn: "Egypt",
    region: "egypt",
    headline: "تجهيز كامل للشركات والمكاتب التنفيذية بأجود أخشاب الزان والأرو",
    headlineEn: "Complete furnishing for companies and executive offices with premium beech and oak wood",
    offerTag: "مساحة ممولة • بث مباشر",
    offerTagEn: "Sponsored Space • Live Stream",
    coverImage: "/images/executive-desk.jpg",
    isLiveNow: true,
    liveFeePi: 0.0005,
    zones: [
      {
        id: "z-4",
        title: "قسم المكاتب التنفيذية",
        titleEn: "Executive Desks Section",
        image: "/images/executive-desk.jpg",
        description: "مكاتب مديرين فاخرة بقشرة الأرو الطبيعي مع وحدات أدراج جانبية.",
        descriptionEn: "Luxury executive desks in natural oak veneer with side drawer units.",
        woodDetails: "قشرة أرو طبيعي • تشطيب نصف لامع",
        woodDetailsEn: "Natural Oak Veneer • Semi-Gloss Finish",
      },
      {
        id: "z-5",
        title: "ركن الكراسي الطبية والمكتبية",
        titleEn: "Ergonomic & Office Chairs Corner",
        image: "/images/office-chair.jpg",
        description: "كراسي أرغونوميك مريحة لساعات العمل الطويلة بجلد طبيعي مسامي.",
        descriptionEn: "Comfortable ergonomic chairs for long working hours with breathable genuine leather.",
        woodDetails: "هيكل معدني مقوى • مسند خشبي",
        woodDetailsEn: "Reinforced Metal Frame • Wooden Armrest",
      },
    ],
  },
  {
    id: "ad-gulf-03",
    showroomName: "جاليري الخليج للأثاث الفاخر",
    showroomNameEn: "Gulf Gallery for Luxury Furniture",
    city: "الرياض / دبي",
    cityEn: "Riyadh / Dubai",
    country: "السعودية",
    countryEn: "Saudi Arabia",
    region: "gulf",
    headline: "توريد وتجهيز القصور والفلل في دول الخليج بأجود الصناعات الدمياطية والعالمية",
    headlineEn: "Supplying and furnishing palaces and villas across the Gulf with top Damietta & global craftsmanship",
    offerTag: "راعي الخليج • عقد ذكي 30%",
    offerTagEn: "Gulf Sponsor • 30% Smart Contract",
    coverImage: "/images/wardrobe.jpg",
    isLiveNow: true,
    liveFeePi: 0.0008,
    zones: [
      {
        id: "z-6",
        title: "صالة غرف النوم الملكية",
        titleEn: "Royal Bedrooms Hall",
        image: "/images/wardrobe.jpg",
        description: "غرف نوم فاخرة بتصميمات عصرية مع خدمة التركيب في جميع مدن الخليج.",
        descriptionEn: "Luxury modern bedroom designs with installation service across all Gulf cities.",
        woodDetails: "خشب أرو وزان مجفف • ضمان شامل",
        woodDetailsEn: "Kiln-Dried Oak & Beech • Full Warranty",
      },
    ],
  },
  {

    id: "ad-europe-04",
    showroomName: "مركز تامكو للتصميم الاوربى",
    showroomNameEn: "TAMCO Europe Design Hub",
    city: "ميلانو / برلين",
    cityEn: "Milan / Berlin",
    country: "ألمانيا",
    countryEn: "Germany",
    region: "europe",
    headline: "أثاث خشبي طبيعي بتصميمات أوروبية وتصنيع يدوي متقن مع شحن مباشر",
    headlineEn: "Natural wooden furniture with European designs, skilled handcrafting, and direct shipping",
    offerTag: "معرض أوروبي معتمد",
    offerTagEn: "Certified European Showroom",
    coverImage: "/images/decor-stand.jpg",
    isLiveNow: false,
    liveFeePi: 0.0008,
    zones: [
      {
        id: "z-7",
        title: "معرض الديكور والتحف الخشبية",
        titleEn: "Decor & Wooden Artifacts Gallery",
        image: "/images/decor-stand.jpg",
        description: "قطع ديكور فريدة مصنوعة من الخشب الطبيعي بتشطيب صديق للبيئة.",
        descriptionEn: "Unique decor pieces crafted from natural wood with an eco-friendly finish.",
        woodDetails: "خشب زان مخرط • معايير جودة أوروبية",
        woodDetailsEn: "Turned Beech Wood • European Quality Standards",
      },
    ],
  },
];
