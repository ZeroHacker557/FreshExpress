/**
 * Uzbek (Latin) — source of truth for all copy.
 * `ru.ts` and `en.ts` must satisfy the `Dict` type derived from this file.
 *
 * Orthography note: this file uses the correct modifier letters
 * ʻ (U+02BB) and ʼ (U+02BC) — never the straight quote '.
 */
export const uz = {
  meta: {
    title: "Fresh Express — bozor mahsulotlari, bir soʻz bilan",
    description:
      "Bozor va doʻkonlardagi hamma narsa: meva-sabzavot, goʻsht, sut mahsulotlari, non va uy-roʻzgʻor. AI yordamchiga oddiy tilda aytasiz — savat oʻzi toʻladi va eshigingizgacha yetib keladi.",
    ogAlt: "Fresh Express ilovasi — AI yordamchisi bilan bozor xaridi",
  },

  common: {
    download: "Ilovani yuklab olish",
    downloadShort: "Yuklab olish",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    language: "Til",
    theme: "Mavzuni almashtirish",
    themeLight: "Yorugʻ",
    themeDark: "Qorongʻi",
    skipToContent: "Asosiy qismga oʻtish",
    placeholder: "Toʻldirilishi kerak",
    demo: "Namuna",
    scroll: "Pastga",
    appStore: "App Store’dan yuklab olish",
    googlePlay: "Google Play’dan yuklab olish",
  },

  nav: {
    features: "Imkoniyatlar",
    ai: "AI yordamchi",
    how: "Qanday ishlaydi",
    business: "Biznes uchun",
    partner: "Hamkorlik",
  },

  hero: {
    h1a: "Yangi mahsulotlar.",
    h1b: "Bir soʻz bilan.",
    sub: "Bozor va doʻkonlardagi hamma narsa — mevadan uy-roʻzgʻorgacha. AI yordamchi bilan ovozli gaplashing — u tushunadi va savatni oʻzi toʻldiradi.",
    imageAlt:
      "Fresh Express ilovasi ochilgan telefon va yangi mahsulotlar solingan yetkazib berish qutisi",
    qrTitle: "Kamerani qarating",
    qrHint: "Telefoningizda ochiladi",
    statRating: "Doʻkon reytingi",
    statDownloads: "Yuklab olishlar",
    statEta: "Oʻrtacha yetkazish",
    liveOrder: "Buyurtma yoʻlda",
    liveOrderEta: "12 daqiqa",
    liveAi: "Savatga qoʻshildi",
    liveAiNote: "AI yordamchi",
  },

  trust: {
    line: "Biz bilan ishlaydigan hamkor restoran va bizneslar",
  },

  ai: {
    eyebrow: "AI yordamchi",
    title: "AI bilan jonli gaplashing — u sizga javob beradi",
    sub: "Ovozli xabar yuboring yoki shunchaki gapiring. Yordamchi sizni tushunadi, oʻz tilingizda ovoz bilan javob qaytaradi va buyurtmani oʻzi rasmiylashtiradi.",
    bullets: [
      {
        title: "Jonli ovozli suhbat",
        text: "Mikrofonni bosib gapiring — yordamchi eshitadi va ovoz bilan javob beradi.",
      },
      {
        title: "Oʻz tilingizda",
        text: "Oʻzbek yoki rus tilida gapiring — javobni ham oʻsha tilda olasiz.",
      },
      {
        title: "Aytdingiz — bajarildi",
        text: "Savatni toʻldiradi, miqdorni hisoblaydi va odatiy xaridlaringizni eslab qoladi.",
      },
    ],
    voice: {
      recording: "Tinglayapman…",
      label: "Ovozli xabar",
      replyHint: "Ovoz bilan javob beradi",
    },
    greeting: "Assalomu alaykum! Bugun nima kerak?",
    tryLabel: "Sinab koʻring:",
    replayLabel: "Suhbatni qaytadan koʻrsatish",
    demoNote:
      "Demo suhbat. Mahsulot nomlari va narxlari — namuna uchun.",
    scripts: [
      {
        id: "osh",
        chip: "Bugun oshga nima kerak?",
        user: "Bugun oshga nima kerak?",
        reply:
          "6 kishilik osh uchun roʻyxat tuzdim. Guruch va sabzini bugungi yangi partiyadan tanladim.",
        items: [
          { name: "Devzira guruch", qty: "2 kg" },
          { name: "Mol goʻshti", qty: "1 kg" },
          { name: "Sabzi", qty: "1,5 kg" },
          { name: "Piyoz", qty: "1 kg" },
        ],
        toast: "4 ta mahsulot savatga qoʻshildi",
      },
      {
        id: "hafta",
        chip: "Haftalik xarid roʻyxati tuzib ber",
        user: "Toʻrt kishilik oilaga haftalik xarid roʻyxati tuzib ber",
        reply:
          "Nonushta, tushlik va kechki ovqatga yetadigan roʻyxat tayyor. Tez buziladiganlarini alohida ajratdim.",
        items: [
          { name: "Tuxum", qty: "20 dona" },
          { name: "Sut", qty: "3 l" },
          { name: "Tovuq filesi", qty: "2 kg" },
          { name: "Pomidor", qty: "2 kg" },
        ],
        toast: "18 ta mahsulot savatga qoʻshildi",
      },
      {
        id: "arzon",
        chip: "Arzonrogʻini tanla",
        user: "Savatdagi mahsulotlarning arzonrogʻini tanla",
        reply:
          "Yaqin doʻkonlardagi narxlarni solishtirdim va 3 ta mahsulotni arzonroq muqobiliga almashtirdim.",
        items: [
          { name: "Paxta yogʻi", qty: "5 l" },
          { name: "Un, oliy nav", qty: "10 kg" },
          { name: "Shakar", qty: "2 kg" },
        ],
        toast: "Savat yangilandi",
      },
    ],
  },

  /** Microcopy inside the phone mockups. Prices are illustrative. */
  app: {
    deliverTo: "Yetkazish manzili",
    address: "Uy",
    search: "Nima kerak?",
    aiTitle: "AI yordamchi",
    aiText: "Gapiring — u eshitadi va bajaradi",
    freshToday: "Bugungi yangi",
    seeAll: "Barchasi",
    currency: "soʻm",
    cart: "Savat",
    total: "Jami",
    checkout: "Buyurtma berish",
    delivery: "Yetkazish",
    free: "Bepul",
    trackTitle: "Buyurtma yoʻlda",
    trackEta: "Yetib keladi",
    courier: "Kuryer",
    profile: "Mening profilim",
    addresses: "Manzillarim",
    orders: "Buyurtmalarim",
    payments: "Toʻlov usullari",
    support: "Yordam",
    products: [
      { name: "Pomidor", price: "14 000", unit: "1 kg" },
      { name: "Sabzi", price: "8 500", unit: "1 kg" },
      { name: "Tandir non", price: "6 000", unit: "1 dona" },
      { name: "Sut 3,2%", price: "12 000", unit: "1 l" },
    ],
  },

  categories: {
    eyebrow: "Kategoriyalar",
    title: "Bozorda bori — ilovada ham bor",
    sub: "Bir buyurtmada bir nechta doʻkondan xarid qilasiz. Yetkazib berish baribir bitta.",
    items: {
      produce: { title: "Meva-sabzavot", note: "Har kuni ertalab yangilanadi" },
      meat: { title: "Goʻsht va baliq", note: "Qassobdan toʻgʻridan-toʻgʻri" },
      dairy: { title: "Sut mahsulotlari", note: "Sovutgichli yetkazish" },
      bakery: { title: "Non va shirinliklar", note: "Issiq tandirdan" },
      drinks: { title: "Ichimliklar", note: "Suv, sharbat, choy" },
      home: { title: "Uy-roʻzgʻor", note: "Kundalik zaruriy buyumlar" },
    },
  },

  how: {
    eyebrow: "Qanday ishlaydi",
    title: "Uch qadam — tamom",
    steps: [
      {
        title: "Tanlang",
        text: "Kategoriyalardan tanlang yoki qidiruvga mahsulot nomini yozing.",
      },
      {
        title: "AI yordam beradi",
        text: "Nimadir esdan chiqdimi? Yordamchiga ayting — roʻyxatni oʻzi toʻldiradi.",
      },
      {
        title: "Eshigingizgacha",
        text: "Kuryer yoʻlga chiqadi, xaritada real vaqtda kuzatib turasiz.",
      },
    ],
  },

  features: {
    eyebrow: "Nega Fresh Express",
    title: "Vaqtingizni tejaydigan mayda-chuyda narsalar",
    items: {
      speed: {
        title: "Tez yetkazib berish",
        text: "Buyurtmani qabul qilgandan keyin yigʻish darhol boshlanadi.",
      },
      tracking: {
        title: "Jonli kuzatuv",
        text: "Kuryer qayerda ekanini xaritada koʻrib turasiz — qoʻngʻiroq qilish shart emas.",
        mapEta: "Yetib keladi",
        mapCourier: "Kuryer",
      },
      fresh: {
        title: "Yangilik kafolati",
        text: "Mahsulot yoqmasa — kuryerga qaytarasiz, puli tiklanadi.",
      },
      payments: {
        title: "Qulay toʻlov",
        text: "Karta, mobil toʻlov yoki qoʻlga naqd — oʻzingizga qulayi.",
      },
      support: {
        title: "24/7 qoʻllab-quvvatlash",
        text: "Ilovadagi chatdan yozing — javob bir necha daqiqada keladi.",
      },
      loyalty: {
        title: "Sodiqlik va chegirmalar",
        text: "Har bir buyurtma uchun bonus toʻplaysiz — keyingi xaridingizda chegirma sifatida ishlatasiz.",
      },
    },
  },

  screens: {
    eyebrow: "Ilova ichida",
    title: "Sodda, tez, chalkashliksiz",
    sub: "Katta tugmalar, aniq narxlar, ortiqcha qadamlarsiz buyurtma.",
    hint: "Surib koʻring",
    items: [
      { title: "Bosh sahifa", text: "Kategoriyalar va bugungi takliflar" },
      { title: "AI bilan suhbat", text: "Gapiring — eshitadi va javob beradi" },
      { title: "Savat", text: "Narx va miqdor bir ekranda" },
      { title: "Kuzatuv", text: "Kuryer xaritada" },
      { title: "Profil", text: "Manzillar va buyurtmalar tarixi" },
    ],
  },


  business: {
    eyebrow: "Biznes uchun taʼminot",
    title: "Restoran va bizneslarni mahsulot bilan taʼminlaymiz",
    sub: "Bu — ilovadan alohida yoʻnalish. Oshxonangizga kerakli mahsulotni ulgurji narxda, jadval boʻyicha oʻzimiz yetkazib beramiz.",
    bullets: [
      {
        title: "Bitta taʼminotchi — barcha mahsulot",
        text: "Meva-sabzavot, goʻsht va baliq, sut mahsulotlari, non, ichimlik va uy-roʻzgʻor — bitta hisobda.",
      },
      {
        title: "Jadval boʻyicha yetkazish",
        text: "Har kuni yoki oʻzingiz belgilagan kunlarda. Ertalab, ish boshlanishidan oldin ham mumkin.",
      },
      {
        title: "Ulgurji narx va rasmiy hujjatlar",
        text: "Hajmga qarab narx, shartnoma va toʻliq hisob-kitob hujjatlari bilan ishlaymiz.",
      },
    ],
    clientsLabel: "Kimlar bilan ishlaymiz",
    note: "Arizani koʻrib chiqib, ish kuni ichida oʻzimiz bogʻlanamiz.",
    form: {
      title: "Ariza qoldiring",
      sub: "Maʼlumotlarni toʻldiring — menejerimiz narxlar roʻyxati bilan bogʻlanadi.",
      name: "Masʼul shaxs",
      namePlaceholder: "Ism va familiya",
      phone: "Telefon raqamingiz",
      phonePlaceholder: "+998 90 123 45 67",
      company: "Tashkilot nomi",
      companyPlaceholder: "Masalan: Milliy Taomlar restorani",
      type: "Biznes turi",
      typePlaceholder: "Turini tanlang",
      region: "Viloyat",
      regionPlaceholder: "Viloyatni tanlang",
      city: "Shahar / tuman",
      cityPlaceholder: "Masalan: Chilonzor tumani",
      address: "Manzil",
      addressPlaceholder: "Koʻcha, uy raqami",
      note: "Qoʻshimcha izoh",
      notePlaceholder: "Qanday mahsulotlar kerak, qancha hajmda, qaysi kunlari…",
      optional: "ixtiyoriy",
      required: "majburiy",
      submit: "Arizani yuborish",
      submitting: "Yuborilmoqda…",
      consent: "Arizani yuborish orqali maʼlumotlaringiz bogʻlanish uchun ishlatilishiga rozilik bildirasiz.",
      successTitle: "Arizangiz qabul qilindi",
      successText: "Rahmat! Menejerimiz koʻrsatilgan raqam orqali tez orada bogʻlanadi.",
      successAgain: "Yana ariza yuborish",
      errorTitle: "Yuborib boʻlmadi",
      errors: {
        name: "Masʼul shaxs ismini kiriting.",
        phone: "Toʻgʻri telefon raqamini kiriting.",
        company: "Tashkilot nomini kiriting.",
        type: "Biznes turini tanlang.",
        region: "Viloyatni tanlang.",
        rateLimit: "Juda koʻp ariza yuborildi. Iltimos, biroz kutib qayta urinib koʻring.",
        generic: "Texnik nosozlik yuz berdi. Birozdan soʻng qayta urinib koʻring.",
      },
    },
  },

  partner: {
    courier: {
      eyebrow: "Kuryerlar uchun",
      title: "Kuryer boʻling",
      text: "Oʻzingizga qulay vaqtda ishlang, toʻlovlar har hafta. Ariza ilova orqali topshiriladi.",
    },
  },

  finalCta: {
    title: "Birinchi buyurtmangiz bir soʻzdan boshlanadi",
    sub: "Ilovani yuklab oling va yordamchiga nima kerakligini ayting.",
    qr: "QR kodni skanerlang",
    imageAlt:
      "Fresh Express ilovasi ochilgan telefon, atrofida pomidor, sabzi, sut va boshqa yangi mahsulotlar",
  },

  footer: {
    tagline: "Bozor mahsulotlari — bir soʻz bilan.",
    columns: {
      product: {
        title: "Mahsulot",
        links: [
          { label: "Imkoniyatlar", href: "#features" },
          { label: "AI yordamchi", href: "#ai" },
          { label: "Qanday ishlaydi", href: "#how" },
          { label: "Ilova ekranlari", href: "#screens" },
          { label: "Biznes uchun taʼminot", href: "#business" },
        ],
      },
      company: {
        title: "Kompaniya",
        links: [
          { label: "Biz haqimizda", href: "#" },
          { label: "Hamkorlik", href: "#partner" },
          { label: "Vakansiyalar", href: "#" },
          { label: "Matbuot uchun", href: "#" },
        ],
      },
      help: {
        title: "Yordam",
        links: [
          { label: "Koʻp beriladigan savollar", href: "#" },
          { label: "Yetkazib berish shartlari", href: "#" },
          { label: "Toʻlov va qaytarish", href: "#" },
          { label: "Aloqa", href: "#" },
        ],
      },
      legal: {
        title: "Huquqiy",
        links: [
          { label: "Maxfiylik siyosati", href: "/privacy" },
          { label: "Ommaviy oferta", href: "/terms" },
          { label: "Foydalanish shartlari", href: "/terms" },
        ],
      },
    },
    rights: "Barcha huquqlar himoyalangan.",
    social: "Ijtimoiy tarmoqlar",
  },

  notFound: {
    title: "Bu sahifa topilmadi",
    sub: "Havola eskirgan yoki manzil notoʻgʻri yozilgan boʻlishi mumkin.",
    cta: "Bosh sahifaga qaytish",
  },

  privacy: {
    title: "Maxfiylik siyosati",
    updated: "Yangilangan sana",
    body: "{{MAXFIYLIK_SIYOSATI_MATNI}} — bu sahifa matni yuridik maslahatchi tomonidan tayyorlanishi kerak.",
  },

  terms: {
    title: "Ommaviy oferta",
    updated: "Yangilangan sana",
    body: "{{OMMAVIY_OFERTA_MATNI}} — bu sahifa matni yuridik maslahatchi tomonidan tayyorlanishi kerak.",
  },
};

/** Widened (non-literal) shape every other locale must satisfy. */
export type Dict = typeof uz;
