import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "uz" | "ru" | "en";

const messages = {
  uz: {
    // Nav & Header
    home: "Bosh sahifa",
    aboutNav: "Kompaniya haqida",
    activitiesNav: "Faoliyat yo‘nalishlari",
    documentsNav: "Hujjatlar",
    contactNav: "Bog‘lanish",
    contactBtn: "Bog‘lanish",
    tagline: "Muhandislik · Gidroenergetika · Texnologiya",

    // Hero
    eyebrow: "MUHANDISLIK · GIDROENERGETIKA · INNOVATSIYA",
    heroTitlePrefix: "Kelajak energiyasi uchun ",
    heroTitleAccent: "muhandislik aniqligi.",
    heroDesc:
      "Farg‘ona davlat texnika universitetining ilmiy salohiyati va zamonaviy muhandislik izlanishlarini gidrotexnika, qayta tiklanuvchi energetika va sanoat yechimlariga aylantiramiz.",
    activitiesBtn: "Yo‘nalishlarni ko‘rish",
    aboutBtn: "Kompaniya haqida",
    location: "Farg‘ona, O‘zbekiston",
    spin: "Universitet spin-off kompaniyasi",
    heroTelemetryTitle: "GIDROTEXNIKA TIZIMI",
    heroTelemetrySub: "ILMIY TADQIQOT → AMALIY NATIJA",
    heroScroll: "Pastga aylantiring",
    hudHydroLabel: "Gidro",
    hudHydroVal: "GES va suv",
    hudSolarLabel: "Quyosh",
    hudSolarVal: "QTE tizimlari",
    hudRdLabel: "Ilmiy-tadqiqot",
    hudRdVal: "FDTU Lab",
    aboutCardSpinOff: "FDTU Spin-off",
    aboutCardDomains: "06 Yo‘nalish",
    aboutCardCountry: "O‘zbekiston",

    // Stats strip
    statsYear: "Nizom tasdiqlangan yil",
    statsGroups: "Asosiy muhandislik guruhlari",
    capital: "So‘m ustav fondi",
    university: "Ta’sischi universitet",

    // Services / Capabilities
    ourAreas: "MUHANDISLIK YO‘NALISHLARI",
    sectionTitlePrefix: "Ilmiy salohiyatdan ",
    sectionTitleAccent: "amaliy yechimlargacha.",
    allAreas: "Barcha 6 yo‘nalish",
    exploreArea: "Batafsil",

    // Showcase
    showcaseEyebrow: "TEXNOLOGIK QAMROV",
    showcaseTitlePrefix: "Gidroenergetika, quyosh tizimlari va ",
    showcaseTitleAccent: "sanoat muhandisligi.",
    showcaseDesc:
      "Jamiyat Nizomida belgilangan asosiy texnologik yo‘nalishlar O‘zbekistonning energetika va suv xo‘jaligi infratuzilmasini rivojlantirishga qaratilgan.",

    // About band
    aboutEyebrow: "KOMPANIYA HAQIDA",
    aboutTitlePrefix: "Universitet ilmiy ishlanmalari va ",
    aboutTitleAccent: "real sektor o‘rtasidagi ko‘prik.",
    more: "Batafsil ma’lumot",
    aboutBandPill1: "Ilmiy-tadqiqot tijoratlashtirish",
    aboutBandPill2: "Gidro va quyosh energetikasi",
    aboutBandPill3: "Texnik sinov va montaj",

    // Contact CTA
    collab: "HAMKORLIK",
    collabTitlePrefix: "Muhandislik loyihangizni ",
    collabTitleAccent: "muhokama qilaylik.",
    collabDesc:
      "Texnik hamkorlik, ilmiy-tadqiqot ishlanmalarini joriy etish va rasmiy murojaatlar bo‘yicha biz bilan bog‘laning.",

    // About page
    aboutTitlePage: "Ilmiy izlanish. Muhandislik. Amaliy natija.",
    aboutDesc:
      "«FERPI GIDRO PROJ» MChJning tashkil etilish maqsadi, huquqiy maqomi va asosiy ma’lumotlari.",
    goal: "BIZNING MAQSADIMIZ",
    goalTitle: "Ilmiy natijalarni amaliyotga olib chiqish.",
    official: "RASMIY MA’LUMOTLAR",
    companyData: "Kompaniya rekvizitlari va ma’lumotlari.",
    fullName: "To‘liq nomi",
    shortName: "Qisqartirilgan nomi",
    founder: "Ta’sischi universitet",
    capitalLabel: "Ustav fondi",
    term: "Faoliyat muddati",
    address: "Yuridik / pochta manzili",
    charterResolutionLabel: "Tasdiqlash asosi",
    charterResolutionVal: "Universitet Kengashining 11.07.2025-yildagi 3-sonli bayonnomasi",

    // Activities page
    activitiesTitle: "Ko‘p tarmoqli muhandislik salohiyati.",
    activitiesDesc:
      "Quyidagi yo‘nalishlar jamiyat Nizomining 4-bo‘limida qayd etilgan faoliyat turlarining mazmunan guruhlangan ko‘rinishidir.",
    areaLabel: "YO‘NALISH",
    legal: "Huquqiy izoh",
    legalActivitiesText:
      "Ushbu sahifadagi yo‘nalishlar Nizomda nazarda tutilgan faoliyat turlarini ifodalaydi. Muayyan faoliyat uchun maxsus ruxsatnoma yoki litsenziya talab etilsa, u tegishli ruxsatnoma olinganidan keyin amalga oshiriladi.",

    // Documents page
    documentsTitle: "Ochiq ma’lumotlar va hujjatlar.",
    documentsDesc:
      "Kompaniya faoliyatiga oid tasdiqlangan ta’sis hujjatlari va rasmiy ma’lumotlar ushbu bo‘limda joylashtiriladi.",
    primaryDocEyebrow: "ASOSIY TA’SIS HUJJATI",
    charter: "«FERPI GIDRO PROJ» MChJ Nizomi",
    documentNote:
      "2025-yil. Farg‘ona davlat texnika universiteti Kengashining 2025-yil 11-iyuldagi 3-sonli bayonnomasida ko‘rib chiqilgan va tasdiqlangan.",
    documentSafe: "Hujjat asosida ma’lumot berilgan",
    documentPending:
      "PDF fayli saytga joylash uchun shaxsiy ma’lumotlardan tozalangan alohida tasdiqlangan nusxa kutilmoqda.",
    documentPrivacyNote:
      "Eslatma: taqdim etilgan skaner nusxasida jismoniy shaxslarning shaxsiy identifikatsiya ma’lumotlari mavjud. Shu sababli u ommaga yuklab olish uchun avtomatik joylashtirilmadi.",

    // Contact page
    contactTitle: "Hamkorlik uchun aloqaga chiqing.",
    contactDesc: "Kompaniya manzili, joylashuvi va rasmiy murojaat tartibi.",
    city: "Farg‘ona shahri, O‘zbekiston",
    map: "Google Xaritada ochish",
    inquiry: "MUROJAAT KANALLARI",
    officialChannels: "Rasmiy aloqa kanallari.",
    contactMissing:
      "Nizom nusxasida telefon raqami va elektron pochta manzili ko‘rsatilmagan. Tasdiqlangan aloqa ma’lumotlari olingach, ushbu bo‘limga qo‘shiladi.",
    contactPendingNote:
      "Telefon va elektron pochta — kompaniya tomonidan tasdiqlangach e’lon qilinadi.",

    // 404
    notFoundEyebrow: "404 — SAHIFA TOPILMADI",
    notFoundTitle: "So‘ralgan sahifa mavjud emas.",
    notFoundDesc: "Manzilni tekshiring yoki bosh sahifaga qayting.",
    backHome: "Bosh sahifaga qaytish",

    // Footer
    footerPages: "Sahifalar",
    footerNote:
      "Ilmiy ishlanmalar va muhandislik salohiyatini gidroenergetika, qayta tiklanuvchi energiya va sanoat yechimlariga yo‘naltirish.",
    footerSource: "Saytdagi ma’lumotlar kompaniya taqdim etgan hujjatlar asosida.",
  },
  ru: {
    // Nav & Header
    home: "Главная",
    aboutNav: "О компании",
    activitiesNav: "Направления",
    documentsNav: "Документы",
    contactNav: "Контакты",
    contactBtn: "Связаться",
    tagline: "Инжиниринг · Гидроэнергетика · Технологии",

    // Hero
    eyebrow: "ИНЖИНИРИНГ · ГИДРОЭНЕРГЕТИКА · ИННОВАЦИИ",
    heroTitlePrefix: "Инженерная точность для ",
    heroTitleAccent: "энергетики будущего.",
    heroDesc:
      "Направляем научный потенциал Ферганского государственного технического университета и инженерные изыскания на создание решений в гидротехнике, ВИЭ и промышленности.",
    activitiesBtn: "Направления деятельности",
    aboutBtn: "О компании",
    location: "Фергана, Узбекистан",
    spin: "Спин-офф компания университета",
    heroTelemetryTitle: "ГИДРОТЕХНИЧЕСКАЯ СИСТЕМА",
    heroTelemetrySub: "НАУЧНЫЕ ИССЛЕДОВАНИЯ → ПРАКТИКА",
    heroScroll: "Листайте вниз",
    hudHydroLabel: "Гидро",
    hudHydroVal: "ГЭС и вода",
    hudSolarLabel: "Солнце",
    hudSolarVal: "ВИЭ системы",
    hudRdLabel: "НИОКР",
    hudRdVal: "Лаб. ФГТУ",
    aboutCardSpinOff: "Спин-офф ФГТУ",
    aboutCardDomains: "06 Направлений",
    aboutCardCountry: "Узбекистан",

    // Stats strip
    statsYear: "Год утверждения устава",
    statsGroups: "Групп направлений",
    capital: "Уставный капитал, сум",
    university: "Университет-учредитель",

    // Services / Capabilities
    ourAreas: "НАШИ КОМПЕТЕНЦИИ",
    sectionTitlePrefix: "От научного потенциала к ",
    sectionTitleAccent: "практическим решениям.",
    allAreas: "Все 6 направлений",
    exploreArea: "Подробнее",

    // Showcase
    showcaseEyebrow: "ТЕХНОЛОГИЧЕСКИЙ ОХВАТ",
    showcaseTitlePrefix: "Гидроэнергетика, солнечные системы и ",
    showcaseTitleAccent: "промышленный инжиниринг.",
    showcaseDesc:
      "Ключевые технологические направления, закреплённые в Уставе общества, ориентированы на развитие энергетической и водной инфраструктуры Узбекистана.",

    // About band
    aboutEyebrow: "О КОМПАНИИ",
    aboutTitlePrefix: "Мост между наукой университета и ",
    aboutTitleAccent: "реальным сектором.",
    more: "Подробнее о компании",
    aboutBandPill1: "Коммерциализация R&D",
    aboutBandPill2: "Гидро- и солнечная энергетика",
    aboutBandPill3: "Испытания и монтаж",

    // Contact CTA
    collab: "СОТРУДНИЧЕСТВО",
    collabTitlePrefix: "Обсудим ваш ",
    collabTitleAccent: "инженерный проект.",
    collabDesc:
      "Свяжитесь с компанией по вопросам технического партнёрства, внедрения разработок и официальных обращений.",

    // About page
    aboutTitlePage: "Исследования. Инжиниринг. Практический результат.",
    aboutDesc:
      "Цели создания, правовой статус и основные сведения об ООО «FERPI GIDRO PROJ».",
    goal: "НАША ЦЕЛЬ",
    goalTitle: "Внедрение научных результатов в практику.",
    official: "ОФИЦИАЛЬНЫЕ СВЕДЕНИЯ",
    companyData: "Реквизиты и сведения о компании.",
    fullName: "Полное наименование",
    shortName: "Сокращённое наименование",
    founder: "Университет-учредитель",
    capitalLabel: "Уставный капитал",
    term: "Срок деятельности",
    address: "Юридический / почтовый адрес",
    charterResolutionLabel: "Основание утверждения",
    charterResolutionVal: "Протокол № 3 Совета университета от 11.07.2025 г.",

    // Activities page
    activitiesTitle: "Многопрофильный инженерный потенциал.",
    activitiesDesc:
      "Ниже приведена тематическая группировка видов деятельности, указанных в разделе 4 Устава общества.",
    areaLabel: "НАПРАВЛЕНИЕ",
    legal: "Правовое примечание",
    legalActivitiesText:
      "Перечисленные направления отражают виды деятельности, предусмотренные Уставом. Если для конкретной деятельности требуется специальное разрешение или лицензия, она осуществляется после их получения.",

    // Documents page
    documentsTitle: "Открытая информация и документы.",
    documentsDesc:
      "В этом разделе размещаются утверждённые учредительные документы и официальные сведения о деятельности компании.",
    primaryDocEyebrow: "ОСНОВНОЙ УЧРЕДИТЕЛЬНЫЙ ДОКУМЕНТ",
    charter: "Устав ООО «FERPI GIDRO PROJ»",
    documentNote:
      "2025 год. Рассмотрен и утверждён протоколом № 3 заседания Совета университета от 11 июля 2025 года.",
    documentSafe: "Информация представлена на основании документа",
    documentPending:
      "Ожидается отдельно утверждённая редакция PDF без персональных данных для публикации на сайте.",
    documentPrivacyNote:
      "Примечание: скан-копия Устава содержит персональные идентификационные данные. Поэтому она не публикуется для открытого скачивания без утверждённой компанией редакции.",

    // Contact page
    contactTitle: "Свяжитесь с нами для сотрудничества.",
    contactDesc: "Адрес, расположение на карте и порядок официальных обращений.",
    city: "Город Фергана, Узбекистан",
    map: "Открыть на Google Картах",
    inquiry: "КАНАЛЫ СВЯЗИ",
    officialChannels: "Официальные каналы связи.",
    contactMissing:
      "В предоставленной копии Устава не указаны телефон и электронная почта. Подтверждённые контакты будут добавлены после получения.",
    contactPendingNote:
      "Телефон и электронная почта будут добавлены после подтверждения компанией.",

    // 404
    notFoundEyebrow: "404 — СТРАНИЦА НЕ НАЙДЕНА",
    notFoundTitle: "Запрашиваемая страница не существует.",
    notFoundDesc: "Проверьте адрес или вернитесь на главную страницу.",
    backHome: "На главную",

    // Footer
    footerPages: "Разделы",
    footerNote:
      "Направляем научные разработки и инженерный потенциал на решения в гидроэнергетике, ВИЭ и промышленности.",
    footerSource: "Информация на сайте основана на документах, предоставленных компанией.",
  },
  en: {
    // Nav & Header
    home: "Home",
    aboutNav: "About",
    activitiesNav: "Activities",
    documentsNav: "Documents",
    contactNav: "Contact",
    contactBtn: "Contact us",
    tagline: "Engineering · Hydropower · Technology",

    // Hero
    eyebrow: "ENGINEERING · HYDROPOWER · INNOVATION",
    heroTitlePrefix: "Engineering precision for ",
    heroTitleAccent: "future energy.",
    heroDesc:
      "Channeling the research strength of Fergana State Technical University into practical hydropower, renewable energy, and industrial technology solutions.",
    activitiesBtn: "Explore capabilities",
    aboutBtn: "About the company",
    location: "Fergana, Uzbekistan",
    spin: "University spin-off company",
    heroTelemetryTitle: "HYDRAULIC & ENERGY SYSTEM",
    heroTelemetrySub: "APPLIED RESEARCH → REAL IMPACT",
    heroScroll: "Scroll to explore",
    hudHydroLabel: "Hydro",
    hudHydroVal: "HPP & Water",
    hudSolarLabel: "Solar",
    hudSolarVal: "Renewables",
    hudRdLabel: "R&D",
    hudRdVal: "FSTU Lab",
    aboutCardSpinOff: "FSTU Spin-off",
    aboutCardDomains: "06 Domains",
    aboutCardCountry: "Uzbekistan",

    // Stats strip
    statsYear: "Charter approval year",
    statsGroups: "Core engineering domains",
    capital: "Registered capital, UZS",
    university: "Founding university",

    // Services / Capabilities
    ourAreas: "OUR EXPERTISE",
    sectionTitlePrefix: "From research potential to ",
    sectionTitleAccent: "practical solutions.",
    allAreas: "All 6 domains",
    exploreArea: "Explore",

    // Showcase
    showcaseEyebrow: "TECHNOLOGICAL SCOPE",
    showcaseTitlePrefix: "Hydropower, solar systems and ",
    showcaseTitleAccent: "industrial engineering.",
    showcaseDesc:
      "Core technological directions defined in the company Charter, supporting the modernization of Uzbekistan’s water and energy infrastructure.",

    // About band
    aboutEyebrow: "ABOUT THE COMPANY",
    aboutTitlePrefix: "A bridge between university research and ",
    aboutTitleAccent: "the real economy.",
    more: "Learn more",
    aboutBandPill1: "R&D Commercialization",
    aboutBandPill2: "Hydro & Solar Power",
    aboutBandPill3: "Testing & Commissioning",

    // Contact CTA
    collab: "PARTNERSHIPS",
    collabTitlePrefix: "Let’s discuss your ",
    collabTitleAccent: "engineering project.",
    collabDesc:
      "Connect with our team for technical collaboration, R&D deployment, and official corporate enquiries.",

    // About page
    aboutTitlePage: "Research. Engineering. Practical impact.",
    aboutDesc:
      "The purpose, legal status and key corporate information of FERPI GIDRO PROJ LLC.",
    goal: "OUR PURPOSE",
    goalTitle: "Bringing research outcomes into practice.",
    official: "OFFICIAL INFORMATION",
    companyData: "Corporate profile & registration details.",
    fullName: "Full legal name",
    shortName: "Short name",
    founder: "Founding university",
    capitalLabel: "Registered capital",
    term: "Operating term",
    address: "Registered / postal address",
    charterResolutionLabel: "Approval basis",
    charterResolutionVal: "University Council Resolution No. 3 dated 11.07.2025",

    // Activities page
    activitiesTitle: "Multidisciplinary engineering capabilities.",
    activitiesDesc:
      "The following categories summarize the activities listed in Section 4 of the company Charter.",
    areaLabel: "DOMAIN",
    legal: "Legal note",
    legalActivitiesText:
      "These categories reflect activities provided for in the Charter. Where a special permit or licence is required by law, the activity may be carried out only after obtaining it.",

    // Documents page
    documentsTitle: "Public information and documents.",
    documentsDesc:
      "Approved corporate documents and official records related to the company’s activities are published in this section.",
    primaryDocEyebrow: "PRIMARY FOUNDING DOCUMENT",
    charter: "FERPI GIDRO PROJ LLC Charter",
    documentNote:
      "2025. Reviewed and approved under Resolution No. 3 of the University Council meeting dated 11 July 2025.",
    documentSafe: "Information provided based on the document",
    documentPending:
      "A separately approved, redacted PDF copy is required before public download.",
    documentPrivacyNote:
      "Note: the scanned Charter contains personal identification data. It will not be published for public download until the company approves a redacted copy.",

    // Contact page
    contactTitle: "Get in touch for partnerships.",
    contactDesc: "Company address, map location and official enquiry channels.",
    city: "Fergana city, Uzbekistan",
    map: "Open in Google Maps",
    inquiry: "ENQUIRIES",
    officialChannels: "Official contact channels.",
    contactMissing:
      "The supplied Charter copy does not include a phone number or email address. Verified contact details will be added when provided.",
    contactPendingNote:
      "Phone and email details will be added once verified by the company.",

    // 404
    notFoundEyebrow: "404 — PAGE NOT FOUND",
    notFoundTitle: "This page does not exist.",
    notFoundDesc: "Check the URL or return to the homepage.",
    backHome: "Back to homepage",

    // Footer
    footerPages: "Pages",
    footerNote:
      "Turning university research and engineering capabilities into hydropower, renewable energy, and industrial solutions.",
    footerSource: "Website information is based on documents supplied by the company.",
  },
} as const;

type Key = keyof typeof messages.uz;

const LocaleContext = createContext<{
  locale: Locale;
  t: (key: Key) => string;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("uz");

  useEffect(() => {
    const saved = localStorage.getItem("fgp-locale") as Locale | null;
    if (saved && ["uz", "ru", "en"].includes(saved)) {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    localStorage.setItem("fgp-locale", next);
    setLocaleState(next);
  };

  const value = useMemo(
    () => ({
      locale,
      t: (key: Key) => messages[locale][key],
      setLocale,
    }),
    [locale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return value;
}
