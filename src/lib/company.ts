export type LocalizedText = {
  uz: string;
  ru: string;
  en: string;
};

export type ActivityGroup = {
  slug: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: {
    uz: string[];
    ru: string[];
    en: string[];
  };
};

export const company = {
  name: "FERPI GIDRO PROJ",
  legalName: {
    uz: "«FERPI GIDRO PROJ» mas’uliyati cheklangan jamiyati",
    ru: "Общество с ограниченной ответственностью «FERPI GIDRO PROJ»",
    en: "FERPI GIDRO PROJ Limited Liability Company",
  },
  shortName: {
    uz: "«FERPI GIDRO PROJ» MChJ",
    ru: "ООО «FERPI GIDRO PROJ»",
    en: "FERPI GIDRO PROJ LLC",
  },
  address: {
    uz: "O‘zbekiston Respublikasi, Farg‘ona viloyati, Farg‘ona shahri, Muruvvat MFY, Farg‘ona ko‘chasi, 86-uy",
    ru: "Республика Узбекистан, Ферганская область, г. Фергана, МСГ Мурувват, ул. Фергана, дом 86",
    en: "86 Fergana Street, Muruvvat MFY, Fergana city, Fergana region, Republic of Uzbekistan",
  },
  registeredCapital: {
    uz: "5 000 000 so‘m",
    ru: "5 000 000 сум",
    en: "UZS 5,000,000",
  },
  term: {
    uz: "Cheklanmagan muddat",
    ru: "Не ограничен",
    en: "Unlimited",
  },
  university: {
    uz: "Farg‘ona davlat texnika universiteti",
    ru: "Ферганский государственный технический университет",
    en: "Fergana State Technical University",
  },
  purpose: {
    uz: "Universitet olimlari, professor-o‘qituvchilari, doktorantlari, magistrantlari hamda talabalarining ilmiy-tadqiqot natijalarini tijoratlashtirish va ularni amaliyotga tatbiq etishga ko‘maklashish.",
    ru: "Коммерциализация результатов научных исследований и разработок учёных, профессорско-преподавательского состава, докторантов, магистрантов и студентов университета и содействие их внедрению в практику.",
    en: "Commercializing research outcomes of university scientists, faculty, doctoral researchers, master’s students and undergraduates, and supporting their practical industrial implementation.",
  },
  coordinates: "40.3842° N · 71.7843° E",
  charterDate: "11.07.2025",
  charterResolution: "№ 3",
} as const;

// Nizomdagi faoliyat turlari mazmunan guruhlangan. Bu ro‘yxat amalda bajarilgan
// loyihalar yoki alohida litsenziya mavjudligini anglatmaydi.
export const activityGroups: ActivityGroup[] = [
  {
    slug: "water-engineering",
    code: "01",
    title: {
      uz: "Suv xo‘jaligi va gidrotexnika",
      ru: "Водное хозяйство и гидротехника",
      en: "Water Management & Hydraulic Engineering",
    },
    summary: {
      uz: "Suv inshootlari, suvni yig‘ish, qayta ishlash va taqsimlash bilan bog‘liq muhandislik yo‘nalishlari.",
      ru: "Сооружение водных объектов, сбор, очистка, обработка и распределение водных ресурсов.",
      en: "Hydraulic structures, water intake, treatment, distribution and hydrological engineering.",
    },
    items: {
      uz: [
        "Suv inshootlarini qurish",
        "Suvni yig‘ish, qayta ishlash va taqsimlash",
        "Muhandislik izlanishlari va texnik maslahatlar",
      ],
      ru: [
        "Строительство гидротехнических и водных сооружений",
        "Сбор, очистка и распределение воды",
        "Инженерные изыскания и технические консультации",
      ],
      en: [
        "Construction of hydraulic & water structures",
        "Water collection, treatment and distribution",
        "Engineering surveys and technical consulting",
      ],
    },
  },
  {
    slug: "energy",
    code: "02",
    title: {
      uz: "Energetika va qayta tiklanuvchi energiya",
      ru: "Энергетика и возобновляемая энергия",
      en: "Energy & Renewable Systems",
    },
    summary: {
      uz: "Gidro va quyosh elektr stansiyalari, elektr energiyasi ishlab chiqarish hamda uzatish tizimlari.",
      ru: "Гидро- и солнечные электростанции, генерация, передача и распределение электроэнергии.",
      en: "Hydropower and solar power plants, electricity generation, transmission and grid integration.",
    },
    items: {
      uz: [
        "Gidroelektr stansiyalari tomonidan elektr energiyasi ishlab chiqarish",
        "Issiqlik va boshqa elektr stansiyalari",
        "Elektr energiyasini uzatish va sotish",
        "Quyosh elektr stansiyalarini qurish",
        "Quyosh energetikasi inshootlarini loyihalash, o‘rnatish va sozlash",
      ],
      ru: [
        "Производство электроэнергии гидроэлектростанциями",
        "Тепловые и иные электростанции",
        "Передача и реализация электроэнергии",
        "Строительство солнечных электростанций",
        "Проектирование, монтаж и наладка объектов солнечной энергетики",
      ],
      en: [
        "Hydropower electricity generation",
        "Thermal and alternative power stations",
        "Electricity transmission and supply",
        "Construction of solar power plants",
        "Design, installation and commissioning of solar facilities",
      ],
    },
  },
  {
    slug: "research",
    code: "03",
    title: {
      uz: "Ilmiy tadqiqot va muhandislik",
      ru: "Научные исследования и инжиниринг",
      en: "Research & Engineering R&D",
    },
    summary: {
      uz: "Tabiiy fanlar, injeneriya va texnik sinovlar sohasidagi ilmiy-tadqiqot hamda eksperimental ishlanmalar.",
      ru: "Фундаментальные и прикладные исследования в естественных науках, инженерии и технических испытаниях.",
      en: "Applied R&D in natural sciences, engineering, technical testing and experimental development.",
    },
    items: {
      uz: [
        "Tabiiy fanlar va injeneriya sohasidagi tadqiqotlar",
        "Ijtimoiy va gumanitar fanlar bo‘yicha tadqiqotlar",
        "Texnik sinovlar va tahlillar",
        "Biotexnologiyalar bo‘yicha ilmiy tadqiqotlar",
      ],
      ru: [
        "Исследования в области естественных наук и инженерии",
        "Исследования в общественных и гуманитарных науках",
        "Технические испытания и лабораторные анализы",
        "Научные исследования в области биотехнологий",
      ],
      en: [
        "Natural sciences & engineering research",
        "Social sciences & humanities research",
        "Technical testing and analytical diagnostics",
        "Biotechnology research & development",
      ],
    },
  },
  {
    slug: "industrial",
    code: "04",
    title: {
      uz: "Sanoat va metall konstruksiyalari",
      ru: "Промышленность и металлоконструкции",
      en: "Industry & Metal Structures",
    },
    summary: {
      uz: "Metallga ishlov berish, po‘lat quvurlar, metall buyumlar va sanoat konstruksiyalarini ishlab chiqarish.",
      ru: "Металлообработка, стальные трубы, литьё и производство промышленных металлоконструкций.",
      en: "Precision metalworking, steel pipes, casting and structural steel fabrication.",
    },
    items: {
      uz: [
        "Qurilish metall konstruksiyalari va buyumlari",
        "Metall eshik va derazalar",
        "Po‘lat quvurlar, profillar va fitinglar",
        "Cho‘yan, po‘lat va rangli metallarni quyish",
        "Metallarga ishlov berish va qoplamalar",
      ],
      ru: [
        "Строительные металлоконструкции и изделия",
        "Металлические двери и оконные конструкции",
        "Стальные трубы, профили и фитинги",
        "Литьё чугуна, стали и цветных металлов",
        "Механическая обработка металлов и защитные покрытия",
      ],
      en: [
        "Structural steel & construction metalware",
        "Industrial metal doors and frames",
        "Steel pipes, profiles and fittings",
        "Iron, steel and non-ferrous metal casting",
        "Metal machining and surface coatings",
      ],
    },
  },
  {
    slug: "equipment",
    code: "05",
    title: {
      uz: "Uskunalar va texnik xizmat",
      ru: "Оборудование и техническое обслуживание",
      en: "Industrial Equipment & Service",
    },
    summary: {
      uz: "Gidravlik, pnevmatik, mexanik, o‘lchash asboblari hamda sanoat uskunalarini montaj qilish va servis.",
      ru: "Гидравлическое, пневматическое, измерительное оборудование, монтаж и сервисное обслуживание.",
      en: "Hydraulic, pneumatic and metering systems, industrial installation and lifecycle maintenance.",
    },
    items: {
      uz: [
        "Gidravlik va pnevmatik uskunalar",
        "Nasos va kompressorlar",
        "O‘lchash, nazorat va sinash asboblari",
        "Sanoat texnikasi va uskunalarini montaj qilish",
        "Uskunalarni ta’mirlash va texnik xizmat ko‘rsatish",
      ],
      ru: [
        "Гидравлическое и пневматическое оборудование",
        "Насосные и компрессорные агрегаты",
        "Контрольно-измерительные и испытательные приборы",
        "Монтаж промышленной техники и оборудования",
        "Ремонт и техническое обслуживание оборудования",
      ],
      en: [
        "Hydraulic and pneumatic power equipment",
        "Industrial pumps and compressors",
        "Measurement, control and testing instruments",
        "Industrial machinery installation",
        "Equipment repair and lifecycle maintenance",
      ],
    },
  },
  {
    slug: "construction-trade",
    code: "06",
    title: {
      uz: "Qurilish va ta’minot yo‘nalishlari",
      ru: "Строительство и снабжение",
      en: "Infrastructure & Supply",
    },
    summary: {
      uz: "Taqsimlovchi muhandislik obyektlari qurilishi, energetika infratuzilmasi va texnik ta’minot.",
      ru: "Строительство распределительных инженерных сетей, энергообъектов и промышленное снабжение.",
      en: "Distribution infrastructure construction, power networks and industrial equipment supply.",
    },
    items: {
      uz: [
        "Taqsimlovchi muhandislik obyektlarini qurish",
        "Elektr energiyasi va telekommunikatsiya obyektlari",
        "Ixtisoslashtirilgan qurilish ishlari",
        "Sanoat uskunalari va materiallari ulgurji savdosi bo‘yicha agentlik faoliyati",
      ],
      ru: [
        "Строительство распределительных инженерных объектов",
        "Объекты электроэнергетики и телекоммуникаций",
        "Специализированные строительно-монтажные работы",
        "Агентская деятельность по оптовой торговле промышленным оборудованием и материалами",
      ],
      en: [
        "Distribution engineering infrastructure construction",
        "Power and telecommunications network facilities",
        "Specialized civil & engineering construction",
        "Wholesale agency for industrial equipment and materials",
      ],
    },
  },
];

export type ShowcaseItem = {
  id: string;
  code: string;
  image: string;
  href: string;
  tag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  metrics: {
    label: LocalizedText;
    value: string;
  }[];
};

export const engineeringShowcase: ShowcaseItem[] = [
  {
    id: "hydropower",
    code: "FGP-01",
    image: "/images/hero-hydropower.jpg",
    href: "/activities#water-engineering",
    tag: {
      uz: "GIDROTEXNIKA VA GES",
      ru: "ГИДРОТЕХНИКА И ГЭС",
      en: "HYDROPOWER & HYDRAULICS",
    },
    title: {
      uz: "Gidroenergetika va suv inshootlari muhandisligi",
      ru: "Гидроэнергетика и проектирование водных сооружений",
      en: "Hydropower Generation & Hydraulic Infrastructure",
    },
    description: {
      uz: "Kichik va o‘rta gidroelektr stansiyalari, suv taqsimlash tizimlari va gidrotexnik inshootlarni loyihalash hamda texnik asoslash.",
      ru: "Проектирование и технико-экономическое обоснование гидроэлектростанций, водозаборов и распределительных систем.",
      en: "Engineering design, hydrological surveys, and feasibility studies for hydropower stations and water distribution networks.",
    },
    metrics: [
      {
        label: { uz: "Yo‘nalish", ru: "Профиль", en: "Domain" },
        value: "Hydro / Civil",
      },
      {
        label: { uz: "Nizom bo‘limi", ru: "Раздел устава", en: "Charter Scope" },
        value: "§ 4.1 — 4.2",
      },
    ],
  },
  {
    id: "renewables",
    code: "FGP-02",
    image: "/images/solar-renewable.jpg",
    href: "/activities#energy",
    tag: {
      uz: "QAYTA TIKLANUVCHI ENERGIYA",
      ru: "ВОЗОБНОВЛЯЕМАЯ ЭНЕРГИЯ",
      en: "RENEWABLE ENERGY",
    },
    title: {
      uz: "Quyosh energetikasi va gibrid elektr tarmoqlari",
      ru: "Солнечная энергетика и гибридные энергосети",
      en: "Solar Power Plants & Grid Integration",
    },
    description: {
      uz: "Quyosh elektr stansiyalarini loyihalash, o‘rnatish, sozlash va mavjud energetika tarmoqlariga integratsiya qilish.",
      ru: "Проектирование, монтаж, пусконаладка солнечных электростанций и их интеграция в существующие электросети.",
      en: "Design, installation, and commissioning of utility and industrial solar power facilities integrated with regional grids.",
    },
    metrics: [
      {
        label: { uz: "Yo‘nalish", ru: "Профиль", en: "Domain" },
        value: "Solar / Grid",
      },
      {
        label: { uz: "Nizom bo‘limi", ru: "Раздел устава", en: "Charter Scope" },
        value: "§ 4.2",
      },
    ],
  },
  {
    id: "industrial-tech",
    code: "FGP-03",
    image: "/images/industrial-turbine.jpg",
    href: "/activities#industrial",
    tag: {
      uz: "SANOAT VA USKUNALAR",
      ru: "ПРОМЫШЛЕННОСТЬ И ОБОРУДОВАНИЕ",
      en: "INDUSTRIAL TECHNOLOGY",
    },
    title: {
      uz: "Metall konstruksiyalari va gidravlik uskunalar",
      ru: "Металлоконструкции и гидравлическое оборудование",
      en: "Precision Metal Structures & Hydraulic Systems",
    },
    description: {
      uz: "Po‘lat quvurlar, metall konstruksiyalar, nasos-kompressor agregatlari hamda sanoat uskunalarini montaj qilish va texnik servis.",
      ru: "Стальные конструкции, трубопроводы, насосно-компрессорное и гидравлическое оборудование, монтаж и сервис.",
      en: "Structural steel fabrication, hydraulic & pneumatic assemblies, pumping stations, and industrial maintenance.",
    },
    metrics: [
      {
        label: { uz: "Yo‘nalish", ru: "Профиль", en: "Domain" },
        value: "Mech / Steel",
      },
      {
        label: { uz: "Nizom bo‘limi", ru: "Раздел устава", en: "Charter Scope" },
        value: "§ 4.4 — 4.5",
      },
    ],
  },
];
