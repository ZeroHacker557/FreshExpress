import type { Dict } from "./uz";

export const en: Dict = {
  meta: {
    title: "Fresh Express — market groceries, in a word",
    description:
      "Everything sold at the bazaar and your corner shop: produce, meat, dairy, bakery and household goods. Tell the AI assistant in plain language and your basket fills itself.",
    ogAlt: "The Fresh Express app — grocery shopping with an AI assistant",
  },

  common: {
    download: "Download the app",
    downloadShort: "Download",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    theme: "Toggle theme",
    themeLight: "Light",
    themeDark: "Dark",
    skipToContent: "Skip to content",
    placeholder: "Needs to be filled in",
    demo: "Demo",
    scroll: "Scroll",
    switcher: {
      label: "Site section",
      app: "Our app",
      appShort: "App",
      business: "Restaurants & business",
      businessShort: "Business",
    },
    appStore: "Download on the App Store",
    googlePlay: "Get it on Google Play",
  },

  nav: {
    ai: "AI assistant",
    how: "How it works",
    features: "Features",
    business: "For business",
    partner: "Couriers",
  },

  hero: {
    h1a: "Fresh groceries.",
    h1b: "In a word.",
    sub: "Everything from the bazaar and the shops around the corner — from fruit to household basics. Talk to the AI assistant out loud — it understands and fills the basket for you.",
    imageAlt:
      "A phone showing the Fresh Express app, in a delivery box packed with fresh groceries",
    qrTitle: "Point your camera",
    qrHint: "Opens on your phone",
    statRating: "Store rating",
    statDownloads: "Downloads",
    statEta: "Average delivery",
    liveOrder: "Order on the way",
    liveOrderEta: "12 minutes",
    liveAi: "Added to basket",
    liveAiNote: "AI assistant",
  },

  trust: {
    line: "Restaurants and businesses that work with us",
  },

  ai: {
    eyebrow: "AI assistant",
    title: "Talk to the AI out loud — it talks back",
    sub: "Send a voice message or simply speak. The assistant understands you, answers out loud in your own language and places the order for you.",
    bullets: [
      {
        title: "Live voice conversation",
        text: "Hold the mic and speak — the assistant hears you and answers in its own voice.",
      },
      {
        title: "In your own language",
        text: "Speak Uzbek or Russian — the answer comes back in the same language.",
      },
      {
        title: "Say it, and it is done",
        text: "Fills the basket, works out the quantities and remembers what you usually buy.",
      },
    ],
    voice: {
      assistantRole: "your assistant",
      ready: "Voice ready",
      composer: "Write a message",
      pause: "Pause", resume: "Play",
    },
    greeting: "Hello! What do you need today?",
    tryLabel: "Try it:",
    replayLabel: "Replay the conversation",
    demoNote: "Demo conversation. Product names and prices are illustrative.",
    scripts: [
      {
        id: "osh",
        chip: "What do I need for plov?",
        user: "What do I need for plov today?",
        reply:
          "Here is a list for plov for six. I picked the rice and carrots from today’s delivery.",
        items: [
          { name: "Devzira rice", qty: "2 kg", price: "28 000" },
          { name: "Beef", qty: "1 kg", price: "95 000" },
          { name: "Carrots", qty: "1.5 kg", price: "8 500" },
          { name: "Onions", qty: "1 kg", price: "6 000" },
        ],
        toast: "4 items added to the basket",
      },
      {
        id: "hafta",
        chip: "Build my weekly shop",
        user: "Build a weekly shopping list for a family of four",
        reply:
          "Your list for breakfasts, lunches and dinners is ready. Perishables are listed separately.",
        items: [
          { name: "Eggs", qty: "20 pcs", price: "32 000" },
          { name: "Milk", qty: "3 l", price: "36 000" },
          { name: "Chicken breast", qty: "2 kg", price: "78 000" },
          { name: "Tomatoes", qty: "2 kg", price: "28 000" },
        ],
        toast: "18 items added to the basket",
      },
      {
        id: "arzon",
        chip: "Find cheaper options",
        user: "Find cheaper options for what is in my basket",
        reply:
          "I compared prices at nearby shops and swapped 3 items for cheaper alternatives.",
        items: [
          { name: "Cottonseed oil", qty: "5 l", price: "89 000" },
          { name: "Flour, premium", qty: "10 kg", price: "62 000" },
          { name: "Sugar", qty: "2 kg", price: "24 000" },
        ],
        toast: "Basket updated",
      },
    ],
  },

  app: {
    deliverTo: "Delivery address",
    address: "Home",
    search: "What do you need?",
    aiTitle: "AI assistant",
    aiText: "Speak — it hears you and acts",
    freshToday: "Fresh today",
    seeAll: "See all",
    currency: "UZS",
    cart: "Basket",
    total: "Total",
    checkout: "Place order",
    delivery: "Delivery",
    free: "Free",
    trackTitle: "Order on the way",
    trackEta: "Arrives in",
    courier: "Courier",
    profile: "My profile",
    addresses: "My addresses",
    orders: "My orders",
    payments: "Payment methods",
    support: "Help",
    products: [
      { name: "Tomatoes", price: "14 000", unit: "1 kg" },
      { name: "Carrots", price: "8 500", unit: "1 kg" },
      { name: "Tandoor bread", price: "6 000", unit: "1 pc" },
      { name: "Milk 3.2%", price: "12 000", unit: "1 l" },
    ],
  },

  categories: {
    eyebrow: "Categories",
    title: "If the market has it, the app has it",
    sub: "One order, several shops. Still a single delivery.",
    items: {
      produce: { title: "Fruit & vegetables", note: "Restocked every morning" },
      meat: { title: "Meat & fish", note: "Straight from the butcher" },
      dairy: { title: "Dairy", note: "Delivered chilled" },
      bakery: { title: "Bread & sweets", note: "Fresh from the tandoor" },
      drinks: { title: "Drinks", note: "Water, juice, tea" },
      home: { title: "Household", note: "Everyday essentials" },
    },
  },

  how: {
    eyebrow: "How it works",
    title: "Five steps, that’s it",
    steps: [
      {
        title: "Sign up",
        text: "Logging in with your phone number takes about a minute.",
      },
      {
        title: "Pick a category",
        text: "From produce to household basics — all in one place.",
      },
      {
        title: "Talk to the AI",
        text: "Say it out loud and the assistant fills the basket for you.",
      },
      {
        title: "Place the order",
        text: "Choose an address and a payment method, then confirm.",
      },
      {
        title: "At your door",
        text: "The courier sets off and you follow them on the map.",
      },
    ],
  },

  features: {
    eyebrow: "Why Fresh Express",
    title: "The small things that save you time",
    items: {
      speed: {
        title: "Fast delivery",
        text: "Picking starts the moment your order is placed.",
      },
      tracking: {
        title: "Live tracking",
        text: "See exactly where the courier is — no phone calls needed.",
        mapEta: "Arrives in",
        mapCourier: "Courier",
      },
      fresh: {
        title: "Freshness guarantee",
        text: "Not happy with an item? Hand it back and you get refunded.",
      },
      payments: {
        title: "Easy payment",
        text: "Card, mobile payment or cash on delivery — whichever suits you.",
      },
      support: {
        title: "24/7 support",
        text: "Message us in the app — we answer within minutes.",
      },
      loyalty: {
        title: "Loyalty & discounts",
        text: "Earn bonus points on every order — use them as a discount next time.",
      },
    },
  },

  screens: {
    eyebrow: "Inside the app",
    title: "Simple, quick, uncluttered",
    sub: "Large buttons, honest prices, ordering without extra steps.",
    hint: "Drag to scroll",
    items: [
      { title: "Home", text: "Categories and today’s offers" },
      { title: "AI conversation", text: "Speak — it hears you and answers" },
      { title: "Basket", text: "Price and quantity on one screen" },
      { title: "Tracking", text: "The courier on the map" },
      { title: "Profile", text: "Addresses and order history" },
    ],
  },


  business: {
    eyebrow: "Supply for business",
    title: "We supply restaurants and other businesses",
    sub: "A separate line of work from the app. We deliver the stock your kitchen needs at wholesale prices, on a schedule you set.",
    bullets: [
      {
        title: "One supplier, everything on the list",
        text: "Produce, meat and fish, dairy, bakery, drinks and household supplies — on a single invoice.",
      },
      {
        title: "Delivery on a schedule",
        text: "Every day, or only on the days you choose. Early morning, before service, is an option.",
      },
      {
        title: "Wholesale pricing and paperwork",
        text: "Volume-based pricing, a proper contract and the full set of accounting documents.",
      },
    ],
    clientsLabel: "Who we supply",
    note: "We review each application and get in touch within one working day.",
    meta: {
      title: "Supply for restaurants and business",
      description:
        "We supply restaurants, cafés, hotels, private schools and other businesses with stock every day. Wholesale pricing, scheduled delivery, a proper contract.",
    },
    nav: {
      supply: "What we supply",
      clients: "Clients",
      how: "How we work",
      why: "Why us",
      about: "About us",
    },
    heroBadges: ["Delivered every day", "Wholesale pricing", "Proper contract"],
    supply: {
      eyebrow: "What we supply",
      title: "Everything your kitchen runs on",
      sub: "One supplier, one invoice, one delivery. No more chasing ten different vendors.",
      items: [
        {
          title: "Fruit and vegetables",
          text: "From the market every morning, in the volume you need — crates or sacks.",
        },
        {
          title: "Meat and fish",
          text: "Straight from the butcher, moved in refrigerated transport.",
        },
        {
          title: "Dairy",
          text: "Milk, cream, cottage cheese, cheese and butter — the cold chain never breaks.",
        },
        {
          title: "Bread and flour",
          text: "Tandoor bread, lavash, flour and ready-made dough.",
        },
        {
          title: "Dry goods",
          text: "Rice, pasta, oil, sugar and spices — by the sack and by the case.",
        },
        {
          title: "Drinks",
          text: "Water, juice and soft drinks — by the case, at warehouse prices.",
        },
        {
          title: "Household and cleaning",
          text: "Napkins, bags, cleaning products and disposable tableware.",
        },
        {
          title: "Not on the list?",
          text: "Tell us and we will find it. For regular clients we source one-off items too.",
        },
      ],
    },
    clients: {
      eyebrow: "Our clients",
      title: "Not just restaurants",
      sub: "We work with any organisation that runs a kitchen — from a small teahouse to a hotel.",
    },
    howSupply: {
      eyebrow: "The process",
      title: "From application to first delivery",
      steps: [
        {
          title: "You send an application",
          text: "Fill in the form, or simply call us.",
        },
        {
          title: "We send prices",
          text: "A manager gets in touch with a price list built around your volume.",
        },
        {
          title: "We sign a contract",
          text: "A proper contract, payment terms and the paperwork agreed up front.",
        },
        {
          title: "We agree a schedule",
          text: "You tell us which days and what time works for your kitchen.",
        },
        {
          title: "We deliver",
          text: "At the agreed time, documents included. After that it runs itself.",
        },
      ],
    },
    why: {
      eyebrow: "Why Fresh Express",
      title: "Supply should be easy to manage",
      items: [
        {
          title: "One number, one account",
          text: "One supplier and one invoice instead of ten separate vendors.",
        },
        {
          title: "Volume-based pricing",
          text: "The more you order the lower the price — written into the contract.",
        },
        {
          title: "Proper paperwork",
          text: "Contract, invoice and the full set of documents your accountant needs.",
        },
        {
          title: "Morning delivery",
          text: "We arrive before service starts, so the kitchen is never waiting.",
        },
        {
          title: "Freshness under control",
          text: "If something is not up to standard, hand it back on the spot.",
        },
        {
          title: "A named manager",
          text: "You deal with one person and never explain yourself twice.",
        },
      ],
    },
    about: {
      eyebrow: "About us",
      title: "Supply is a business of its own",
      body: [
        "Fresh Express runs two lines of business. The first is the consumer app. The second — the one you are looking at — is wholesale supply for companies. Separate teams, separate logistics.",
        "We source directly from the bazaars and from producers. There are no extra middlemen, so both the price and the quality stay under our control.",
        "Restaurants, cafés, hotels, private schools and catering kitchens work with us today — you saw their logos above.",
      ],
    },
    finalCta: {
      title: "Apply today, and know your prices tomorrow",
      sub: "Our manager will be in touch within one working day with a price list.",
    },
    form: {
      title: "Send an application",
      sub: "Fill in the form and our manager will get in touch with a price list.",
      name: "Contact person",
      namePlaceholder: "First and last name",
      phone: "Phone number",
      phonePlaceholder: "+998 90 123 45 67",
      company: "Organisation name",
      companyPlaceholder: "For example: Milliy Taomlar restaurant",
      type: "Type of business",
      typePlaceholder: "Choose a type",
      region: "Region",
      regionPlaceholder: "Choose a region",
      city: "City / district",
      cityPlaceholder: "For example: Chilanzar district",
      address: "Address",
      addressPlaceholder: "Street, building number",
      note: "Anything else",
      notePlaceholder: "What products you need, in what volume, on which days…",
      optional: "optional",
      required: "required",
      submit: "Send application",
      submitting: "Sending…",
      consent: "By sending this form you agree that your details may be used to contact you.",
      successTitle: "Application received",
      successText: "Thank you. Our manager will call you on the number you gave.",
      successAgain: "Send another application",
      errorTitle: "Could not send",
      errors: {
        name: "Please enter a contact person.",
        phone: "Please enter a valid phone number.",
        company: "Please enter the organisation name.",
        type: "Please choose a type of business.",
        region: "Please choose a region.",
        rateLimit: "Too many applications. Please wait a moment and try again.",
        generic: "Something went wrong on our side. Please try again shortly.",
      },
    },
  },

  partner: {
    courier: {
      eyebrow: "For couriers",
      title: "Become a courier",
      text: "Work the hours that suit you, get paid every week. You apply straight from the app.",
    },
  },

  finalCta: {
    title: "Your first order starts with a single word",
    sub: "Download the app and just tell the assistant what you need.",
    qr: "Scan the QR code",
    imageAlt:
      "A phone showing the Fresh Express app, surrounded by a tomato, a carrot, milk and other fresh produce",
  },

  pages: {
    about: {
      title: "About us",
      intro:
        "Fresh Express runs two lines of business: a consumer delivery app, and wholesale supply for other companies.",
      blocks: [
        {
          heading: "What we do",
          body: [
            "Through our app people order groceries from bazaars and neighbourhood shops. The app has an AI assistant — you talk to it out loud in your own language and it fills the basket and places the order.",
            "We also supply restaurants, cafés, hotels, private schools and other businesses at wholesale prices. That side of the company runs independently of the app.",
          ],
        },
        {
          heading: "Why Fresh Express",
          body: [
            "Going to the market, comparing prices and carrying it all home takes time. We give that time back: you say what you need, we bring it.",
            "We source directly from the bazaars and shops, so both the price and the freshness stay under our control.",
          ],
        },
        {
          heading: "Company details",
          body: ["{{LEGAL_NAME}}", "{{TAX_ID}}", "{{REGISTERED_ADDRESS}}"],
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      intro: "The questions we get most often about ordering, payment and delivery.",
      blocks: [
        {
          heading: "How long does delivery take?",
          body: [
            "Picking starts the moment your order is placed. The exact time depends on your address and how busy we are, and is shown in the app.",
          ],
        },
        {
          heading: "How can I pay?",
          body: [
            "With Click, Payme, Uzum Bank, Humo and Uzcard — or cash to the courier.",
          ],
        },
        {
          heading: "What if I do not like an item?",
          body: [
            "Hand it back to the courier on the spot. Its cost is deducted from the order or refunded to your payment method.",
          ],
        },
        {
          heading: "How does the AI assistant work?",
          body: [
            "Hold the mic and speak in your own language — it hears you, understands and answers out loud. It fills the basket and works out the quantities itself.",
          ],
        },
        {
          heading: "Which areas do you deliver to?",
          body: ["{{DELIVERY_AREAS}}"],
        },
        {
          heading: "I need supply for my restaurant. What now?",
          body: [
            "Send an application from the “Supply for business” section on the home page — our manager will be in touch within one working day.",
          ],
        },
      ],
    },
    delivery: {
      title: "Delivery terms",
      intro: "The rules for the journey from a placed order to your door.",
      blocks: [
        {
          heading: "How it works",
          body: [
            "Once your order is confirmed, picking begins. When it is ready the courier sets off and you follow them live on the map in the app.",
          ],
        },
        {
          heading: "Hours and timing",
          body: ["{{OPENING_HOURS}}", "{{AVERAGE_TIME}}"],
        },
        {
          heading: "Cost and minimum order",
          body: ["{{DELIVERY_FEE}}", "{{MINIMUM_ORDER}}"],
        },
        {
          heading: "Service area",
          body: ["{{DELIVERY_AREAS}}"],
        },
      ],
    },
    payment: {
      title: "Payment and refunds",
      intro: "How you can pay, and what happens if something is not right.",
      blocks: [
        {
          heading: "Payment methods",
          body: [
            "Pay in the app with Click, Payme, Uzum Bank, Humo or Uzcard. You can also hand cash to the courier.",
          ],
        },
        {
          heading: "Freshness guarantee",
          body: [
            "If an item the courier brings is not right, hand it back on the spot — you do not have to explain why.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "The cost of a returned item is deducted from the order. If payment has already gone through, the money is returned to your payment method.",
            "{{REFUND_WINDOW}}",
          ],
        },
      ],
    },
    contact: {
      title: "Contact",
      intro: "Got a question, or want to work with us? Get in touch.",
      phonesLabel: "Phone",
      emailLabel: "E-mail",
      socialsLabel: "Social media",
      addressLabel: "Address",
      businessTitle: "Supply for business",
      businessText:
        "Need wholesale supply for a restaurant, café, hotel or school? Send an application and our manager will be in touch within one working day.",
      businessCta: "Send an application",
    },
  },

  footer: {
    tagline: "Market groceries — in a word.",
    columns: {
      product: {
        title: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "AI assistant", href: "#ai" },
          { label: "How it works", href: "#how" },
          { label: "App screens", href: "#screens" },
          { label: "Supply for business", href: "/business" },
        ],
      },
      company: {
        title: "Company",
        links: [
          { label: "About us", href: "/about" },
          { label: "Become a courier", href: "#partner" },
          { label: "Contact", href: "/contact" },
        ],
      },
      help: {
        title: "Help",
        links: [
          { label: "FAQ", href: "/faq" },
          { label: "Delivery terms", href: "/delivery" },
          { label: "Payment & refunds", href: "/payment" },
        ],
      },
      legal: {
        title: "Legal",
        links: [
          { label: "Privacy policy", href: "/privacy" },
          { label: "Public offer", href: "/terms" },
          { label: "Terms of use", href: "/terms" },
        ],
      },
    },
    rights: "All rights reserved.",
    social: "Social media",
  },

  notFound: {
    title: "This page could not be found",
    sub: "The link may be out of date, or the address was mistyped.",
    cta: "Back to the home page",
  },

  privacy: {
    title: "Privacy policy",
    updated: "Last updated",
    body: "{{PRIVACY_POLICY_TEXT}} — the text of this page must be prepared by a legal adviser.",
  },

  terms: {
    title: "Public offer",
    updated: "Last updated",
    body: "{{TERMS_TEXT}} — the text of this page must be prepared by a legal adviser.",
  },
};
