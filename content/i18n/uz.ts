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
    switcher: {
      label: "Sayt boʻlimi",
      app: "Ilovamiz",
      appShort: "Ilova",
      business: "Restoran va bizneslar",
      businessShort: "Biznes",
    },
    appStore: "App Store’dan yuklab olish",
    googlePlay: "Google Play’dan yuklab olish",
  },

  /** Ordered exactly as the sections appear down the page. */
  nav: {
    ai: "AI yordamchi",
    how: "Qanday ishlaydi",
    features: "Imkoniyatlar",
    business: "Biznes uchun",
    partner: "Kuryerlik",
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
      assistantRole: "sizning yordamchingiz",
      ready: "Ovoz tayyor",
      composer: "Xabar yozish",
      pause: "Toʻxtatib turish", resume: "Davom ettirish",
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
          { name: "Devzira guruch", qty: "2 kg", price: "28 000" },
          { name: "Mol goʻshti", qty: "1 kg", price: "95 000" },
          { name: "Sabzi", qty: "1,5 kg", price: "8 500" },
          { name: "Piyoz", qty: "1 kg", price: "6 000" },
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
          { name: "Tuxum", qty: "20 dona", price: "32 000" },
          { name: "Sut", qty: "3 l", price: "36 000" },
          { name: "Tovuq filesi", qty: "2 kg", price: "78 000" },
          { name: "Pomidor", qty: "2 kg", price: "28 000" },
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
          { name: "Paxta yogʻi", qty: "5 l", price: "89 000" },
          { name: "Un, oliy nav", qty: "10 kg", price: "62 000" },
          { name: "Shakar", qty: "2 kg", price: "24 000" },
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
    title: "Besh qadam — tamom",
    steps: [
      {
        title: "Roʻyxatdan oʻting",
        text: "Telefon raqamingiz orqali bir daqiqada kirasiz.",
      },
      {
        title: "Kategoriyani tanlang",
        text: "Meva-sabzavotdan uy-roʻzgʻorgacha — hammasi bir joyda.",
      },
      {
        title: "AI bilan gaplashing",
        text: "Ovozli ayting — yordamchi savatni oʻzi toʻldiradi.",
      },
      {
        title: "Buyurtma bering",
        text: "Manzil va toʻlov usulini tanlab tasdiqlaysiz.",
      },
      {
        title: "Eshigingizda",
        text: "Kuryer yoʻlga chiqadi, xaritada kuzatib turasiz.",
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
    meta: {
      title: "Restoran va bizneslar uchun taʼminot",
      description:
        "Restoran, kafe, mehmonxona, xususiy maktab va boshqa bizneslarni har kuni mahsulot bilan taʼminlaymiz. Ulgurji narx, jadval boʻyicha yetkazish, rasmiy shartnoma.",
    },
    nav: {
      supply: "Assortiment",
      clients: "Mijozlar",
      how: "Qanday ishlaymiz",
      why: "Nega biz",
      about: "Biz haqimizda",
    },
    heroBadges: ["Har kuni yetkazamiz", "Ulgurji narx", "Rasmiy shartnoma"],
    supply: {
      eyebrow: "Assortiment",
      title: "Oshxonangizga kerak boʻlgan hamma narsa",
      sub: "Bitta taʼminotchi, bitta hisob-faktura, bitta yetkazish. Oʻnta yetkazuvchi bilan gaplashish shart emas.",
      items: [
        {
          title: "Meva-sabzavot",
          text: "Har kuni ertalab bozordan, kerakli hajmda — qutida yoki qopda.",
        },
        {
          title: "Goʻsht va baliq",
          text: "Qassobdan toʻgʻridan-toʻgʻri, sovutgichli transportda.",
        },
        {
          title: "Sut mahsulotlari",
          text: "Sut, qaymoq, tvorog, pishloq va sariyogʻ — sovuq zanjir buzilmaydi.",
        },
        {
          title: "Non va un mahsulotlari",
          text: "Tandir non, lavash, un va tayyor xamir.",
        },
        {
          title: "Bakaleya",
          text: "Guruch, makaron, yogʻ, shakar va ziravorlar — qop va yashiklarda.",
        },
        {
          title: "Ichimliklar",
          text: "Suv, sharbat va gazli ichimliklar — yashikda, ombor narxida.",
        },
        {
          title: "Uy-roʻzgʻor va tozalash",
          text: "Salfetka, paket, yuvish vositalari va bir martalik idishlar.",
        },
        {
          title: "Roʻyxatda yoʻqmi?",
          text: "Ayting — topamiz. Doimiy mijozlar uchun alohida pozitsiyalarni ham olib kelamiz.",
        },
      ],
    },
    clients: {
      eyebrow: "Mijozlarimiz",
      title: "Faqat restoranlar emas",
      sub: "Oshxonasi bor har qanday tashkilot bilan ishlaymiz — kichik choyxonadan mehmonxonagacha.",
    },
    howSupply: {
      eyebrow: "Jarayon",
      title: "Arizadan birinchi yetkazishgacha",
      steps: [
        {
          title: "Ariza qoldirasiz",
          text: "Formani toʻldirasiz yoki shunchaki qoʻngʻiroq qilasiz.",
        },
        {
          title: "Narxlarni yuboramiz",
          text: "Menejer bogʻlanadi va hajmingizga qarab narxlar roʻyxatini beradi.",
        },
        {
          title: "Shartnoma tuzamiz",
          text: "Rasmiy shartnoma, toʻlov shartlari va hujjatlar kelishiladi.",
        },
        {
          title: "Jadvalni belgilaymiz",
          text: "Qaysi kunlari va soat nechada kelishimizni oʻzingiz aytasiz.",
        },
        {
          title: "Yetkazib beramiz",
          text: "Belgilangan vaqtda, hujjatlari bilan birga. Keyingisi — avtomatik.",
        },
      ],
    },
    why: {
      eyebrow: "Nega Fresh Express",
      title: "Taʼminotni boshqarish oson boʻlishi kerak",
      items: [
        {
          title: "Bitta raqam, bitta hisob",
          text: "Oʻnta yetkazuvchi oʻrniga bitta taʼminotchi va bitta hisob-faktura.",
        },
        {
          title: "Hajmga qarab narx",
          text: "Buyurtma hajmi oshgani sayin narx tushadi — shartnomada aniq yoziladi.",
        },
        {
          title: "Rasmiy hujjatlar",
          text: "Shartnoma, hisob-faktura va buxgalteriya uchun toʻliq paket.",
        },
        {
          title: "Ertalabki yetkazish",
          text: "Ish boshlanishidan oldin keltiramiz — oshxona boʻsh qolmaydi.",
        },
        {
          title: "Yangilik nazorati",
          text: "Mahsulot talabga javob bermasa — oʻsha yerda qaytarasiz.",
        },
        {
          title: "Shaxsiy menejer",
          text: "Bitta odam bilan ishlaysiz, har safar qaytadan tushuntirmaysiz.",
        },
      ],
    },
    about: {
      eyebrow: "Biz haqimizda",
      title: "Taʼminot — bizning alohida yoʻnalishimiz",
      body: [
        "Fresh Express ikki yoʻnalishda ishlaydi. Birinchisi — aholi uchun mobil ilova. Ikkinchisi, siz hozir koʻrayotgan yoʻnalish — bizneslar uchun ulgurji taʼminot. Ular alohida jamoalar, alohida logistika.",
        "Mahsulotlarni bevosita bozor va ishlab chiqaruvchilardan olamiz. Oradagi ortiqcha vositachilar yoʻq — shuning uchun narx ham, sifat ham nazoratimizda.",
        "Bugun restoran, kafe, mehmonxona, xususiy maktab va katering oshxonalari biz bilan ishlaydi. Ularning roʻyxatini yuqorida koʻrdingiz.",
      ],
    },
    finalCta: {
      title: "Bugun ariza qoldiring — ertaga narxlarni bilasiz",
      sub: "Menejerimiz ish kuni ichida bogʻlanadi va narxlar roʻyxatini yuboradi.",
    },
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

  pages: {
    about: {
      title: "Biz haqimizda",
      intro:
        "Fresh Express — ikki yoʻnalishda ishlaydigan kompaniya: aholi uchun mobil yetkazib berish ilovasi va bizneslar uchun ulgurji taʼminot.",
      blocks: [
        {
          heading: "Nima qilamiz",
          body: [
            "Mobil ilovamiz orqali odamlar bozor va doʻkonlardagi mahsulotlarni buyurtma qiladi. Ilovada AI yordamchi bor — u bilan oʻz tilingizda ovozli gaplashasiz, u savatni toʻldiradi va buyurtmani rasmiylashtiradi.",
            "Bundan tashqari restoran, kafe, mehmonxona, xususiy maktab va boshqa bizneslarni ulgurji narxda mahsulot bilan taʼminlaymiz. Bu yoʻnalish ilovadan alohida ishlaydi.",
          ],
        },
        {
          heading: "Nega Fresh Express",
          body: [
            "Bozorga chiqish, narx solishtirish va yukni tashish vaqt oladi. Biz shu vaqtni qaytarib beramiz: siz aytasiz — biz yetkazamiz.",
            "Mahsulotlarni bevosita bozor va doʻkonlardan olamiz, shuning uchun narx ham, yangilik ham nazoratda.",
          ],
        },
        {
          heading: "Rekvizitlar",
          body: ["{{YURIDIK_NOM}}", "{{STIR}}", "{{YURIDIK_MANZIL}}"],
        },
      ],
    },
    faq: {
      title: "Koʻp beriladigan savollar",
      intro: "Buyurtma, toʻlov va yetkazib berish boʻyicha eng koʻp soʻraladiganlar.",
      blocks: [
        {
          heading: "Yetkazib berish qancha vaqt oladi?",
          body: [
            "Buyurtma qabul qilingandan keyin yigʻish darhol boshlanadi. Aniq vaqt manzilingiz va bandlikka qarab ilovada koʻrsatiladi.",
          ],
        },
        {
          heading: "Qanday toʻlash mumkin?",
          body: [
            "Click, Payme, Uzum Bank, Humo va Uzcard orqali yoki kuryerga naqd pul bilan.",
          ],
        },
        {
          heading: "Mahsulot yoqmasa nima boʻladi?",
          body: [
            "Kuryerga oʻsha yerda qaytarasiz. Uning summasi buyurtmadan chegiriladi yoki toʻlov usulingizga qaytariladi.",
          ],
        },
        {
          heading: "AI yordamchi qanday ishlaydi?",
          body: [
            "Mikrofonni bosib oʻz tilingizda gapirasiz — u eshitadi, tushunadi va ovoz bilan javob beradi. Savatni oʻzi toʻldiradi va miqdorni hisoblaydi.",
          ],
        },
        {
          heading: "Qaysi hududlarga yetkazasiz?",
          body: ["{{YETKAZISH_HUDUDLARI}}"],
        },
        {
          heading: "Restoranim uchun taʼminot kerak. Nima qilay?",
          body: [
            "Bosh sahifadagi «Biznes uchun taʼminot» boʻlimidan ariza qoldiring — menejerimiz ish kuni ichida bogʻlanadi.",
          ],
        },
      ],
    },
    delivery: {
      title: "Yetkazib berish shartlari",
      intro: "Buyurtma qabul qilinganidan eshigingizgacha boʻlgan yoʻlning qoidalari.",
      blocks: [
        {
          heading: "Qanday ishlaydi",
          body: [
            "Buyurtma tasdiqlangach yigʻish boshlanadi. Mahsulotlar tayyor boʻlgach kuryer yoʻlga chiqadi va uni ilovadagi xaritada real vaqtda kuzatib turasiz.",
          ],
        },
        {
          heading: "Ish vaqti va muddat",
          body: ["{{ISH_VAQTI}}", "{{OʻRTACHA_MUDDAT}}"],
        },
        {
          heading: "Narx va minimal buyurtma",
          body: ["{{YETKAZISH_NARXI}}", "{{MINIMAL_BUYURTMA}}"],
        },
        {
          heading: "Xizmat hududi",
          body: ["{{YETKAZISH_HUDUDLARI}}"],
        },
      ],
    },
    payment: {
      title: "Toʻlov va qaytarish",
      intro: "Qanday toʻlash mumkin va mahsulot yoqmasa nima qilish kerak.",
      blocks: [
        {
          heading: "Toʻlov usullari",
          body: [
            "Click, Payme, Uzum Bank, Humo va Uzcard kartalari bilan ilovada toʻlaysiz. Naqd pulni kuryerga topshirish ham mumkin.",
          ],
        },
        {
          heading: "Yangilik kafolati",
          body: [
            "Kuryer keltirgan mahsulot sizga yoqmasa — oʻsha yerda qaytarasiz, sababini tushuntirish shart emas.",
          ],
        },
        {
          heading: "Pul qaytarish",
          body: [
            "Qaytarilgan mahsulot summasi buyurtmadan chegiriladi. Agar toʻlov allaqachon amalga oshirilgan boʻlsa, mablagʻ toʻlov usulingizga qaytariladi.",
            "{{QAYTARISH_MUDDATI}}",
          ],
        },
      ],
    },
    contact: {
      title: "Aloqa",
      intro: "Savolingiz bormi yoki hamkorlik taklif qilmoqchimisiz — bogʻlaning.",
      phonesLabel: "Telefon",
      emailLabel: "Elektron pochta",
      socialsLabel: "Ijtimoiy tarmoqlar",
      addressLabel: "Manzil",
      businessTitle: "Biznes uchun taʼminot",
      businessText:
        "Restoran, kafe, mehmonxona yoki maktabingiz uchun ulgurji taʼminot kerakmi? Ariza qoldiring — menejerimiz ish kuni ichida bogʻlanadi.",
      businessCta: "Ariza qoldirish",
    },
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
          { label: "Biznes uchun taʼminot", href: "/business" },
        ],
      },
      company: {
        title: "Kompaniya",
        links: [
          { label: "Biz haqimizda", href: "/about" },
          { label: "Kuryer boʻlish", href: "#partner" },
          { label: "Aloqa", href: "/contact" },
        ],
      },
      help: {
        title: "Yordam",
        links: [
          { label: "Koʻp beriladigan savollar", href: "/faq" },
          { label: "Yetkazib berish shartlari", href: "/delivery" },
          { label: "Toʻlov va qaytarish", href: "/payment" },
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
