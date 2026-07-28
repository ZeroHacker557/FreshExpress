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
    appStore: "Download on the App Store",
    googlePlay: "Get it on Google Play",
  },

  nav: {
    features: "Features",
    ai: "AI assistant",
    how: "How it works",
    business: "For business",
    partner: "Partners",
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
      recording: "Listening…",
      label: "Voice message",
      replyHint: "Answers out loud",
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
          { name: "Devzira rice", qty: "2 kg" },
          { name: "Beef", qty: "1 kg" },
          { name: "Carrots", qty: "1.5 kg" },
          { name: "Onions", qty: "1 kg" },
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
          { name: "Eggs", qty: "20 pcs" },
          { name: "Milk", qty: "3 l" },
          { name: "Chicken breast", qty: "2 kg" },
          { name: "Tomatoes", qty: "2 kg" },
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
          { name: "Cottonseed oil", qty: "5 l" },
          { name: "Flour, premium", qty: "10 kg" },
          { name: "Sugar", qty: "2 kg" },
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
    title: "Three steps, that’s it",
    steps: [
      {
        title: "Choose",
        text: "Open a category or type the product name into search.",
      },
      {
        title: "The AI helps",
        text: "Forgot something? Tell the assistant — it fills the list in for you.",
      },
      {
        title: "To your door",
        text: "The courier sets off and you follow them live on the map.",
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
          { label: "Supply for business", href: "#business" },
        ],
      },
      company: {
        title: "Company",
        links: [
          { label: "About us", href: "#" },
          { label: "Partners", href: "#partner" },
          { label: "Careers", href: "#" },
          { label: "Press", href: "#" },
        ],
      },
      help: {
        title: "Help",
        links: [
          { label: "FAQ", href: "#" },
          { label: "Delivery terms", href: "#" },
          { label: "Payment & refunds", href: "#" },
          { label: "Contact", href: "#" },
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
