/* ============================================================
   N.S. CORPORATION — SITE CONTENT
   ------------------------------------------------------------
   Single source of truth for ALL editable static content.
   Vehicle stock lives in the database (managed from /admin)
   and is loaded live from /api/vehicles.
   ============================================================ */

const SITE = {

  /* ---------- Brand & logo ---------- */
  brand: {
    short: "N.S.",
    full: "Corporation",
    noun: "N.S. Corporation",
    legalName: "N.S. CORPORATION CO., LTD.",
    motto: "Japan Quality. Global Trust."
  },

  /* ---------- Contact channels (used site-wide) ---------- */
  contactInfo: {
    phone: "+81 90-8410-5655",
    phoneHref: "+819084105655",
    whatsapp: "+81 90-8410-5655",
    whatsappHref: "819084105655",
    email: "nscorporation.jp@gmail.com",
    emailHref: "nscorporation.jp@gmail.com",
    address: "Chiba, Japan",
    hours: "Mon – Sat : 9:00 – 18:00 (JST)",
    socials: [
      { icon: "facebook", label: "Facebook", href: "#" },
      { icon: "instagram", label: "Instagram", href: "#" },
      { icon: "whatsapp", label: "WhatsApp", href: "https://wa.me/819084105655" }
    ]
  },

  /* ---------- Top bar ---------- */
  topbar: {
    left: "Japan — Japanese Vehicle Sourcing & Export",
    hours: "Mon – Sat : 9:00 – 18:00 (JST)"
  },

  /* ---------- Navigation ---------- */
  nav: {
    links: [
      { label: "Home", href: "#home" },
      { label: "Ready Stock", href: "#vehicles" },
      { label: "Services", href: "#services" },
      { label: "Payment Info", href: "#bank" },
      { label: "FAQ", href: "faq.html" },
      { label: "Contact", href: "#contact" }
    ],
    cta: { label: "Get a Quote", href: "#contact" }
  },

  /* ---------- Hero ---------- */
  hero: {
    title: "Japanese Vehicles.",
    titleGold: "Sourced & Shipped Worldwide.",
    sub: "Quality Japanese vehicles sourced directly from Japan for customers around the world. From vehicle selection to international shipping, N.S. CORPORATION handles the process from purchase to delivery.",
    primaryCta: { label: "Contact Us", href: "#contact" },
    slides: [
      { src: "assets/img/hero-1.jpg", alt: "Premium black coupe" },
      { src: "assets/img/hero-2.jpg", alt: "Black sports car in the dark" },
      { src: "assets/img/hero-3.jpg", alt: "Supercar front in low light" }
    ],
    stats: [
      { num: 19, suffix: "+", label: "Years of Experience" },
      { num: 25, suffix: "+", label: "Countries Served" },
      { num: 5000, suffix: "+", label: "Vehicles Exported" },
      { num: 100, suffix: "%", label: "Transparent Deals" }
    ]
  },

  /* ---------- About ---------- */
  about: {
    title: "About N.S.",
    titleGold: "Corporation",
    paragraphs: [
      '<b>N.S. CORPORATION CO., LTD.</b> is a Japan-based automotive company specializing in Japanese vehicle sourcing, domestic sales and international vehicle exports.',
      'With experience in the automotive industry since <b>2007</b>, we provide customers with access to quality Japanese vehicles through our network of auctions and suppliers throughout Japan.',
      'From sourcing and purchasing to export documentation and international shipping, our goal is to provide a <b>transparent and reliable</b> vehicle buying experience for customers worldwide.'
    ],
    panel: {
      emblem: "Established",
      years: 2007,
      yearsSuffix: "",
      note: "Serving Customers Worldwide",
      values: [
        { title: "Integrity First", text: "Honest deals & clear communication, always." },
        { title: "Precision", text: "Every vehicle verified against its auction sheet & grade." },
        { title: "Care Without Borders", text: "Full support from purchase to delivery." }
      ]
    }
  },

  /* ---------- Vehicle stock ---------- */
  vehicles: {
    heading: "Find Your",
    headingGold: "Vehicle.",
    sub: "Search our stock by make, model and year — every vehicle listed with full details and a clear status.",
    filters: ["ALL", "AVAILABLE", "RESERVED", "SOLD"],
    bodyTypes: ["All", "Sedan", "Hatchback", "SUV", "Crossover", "Coupe", "Minivan / Van", "Pickup", "Wagon", "K.Car", "Truck", "Other"],
    currency: { options: ["JPY", "USD", "BDT", "CAD"], rates: { JPY: 1, USD: 150, BDT: 1.3, CAD: 110 } },
    priceLabel: "FOB Price",
    priceHidden: "Contact for Price",
    viewLabel: "View Details",
    emptyMsg: "New vehicles are being prepared for listing — please contact us for the latest available stock.",
    noMatchMsg: "No vehicles match your search — try different filters, or contact us and we will source one for you.",
    search: {
      make: "Make",
      model: "Model",
      year: "Registration Year",
      allMakes: "All Makes",
      allModels: "All Models",
      from: "From",
      to: "To",
      go: "Search",
      reset: "Reset"
    },
    waMessage: "Hello N.S. CORPORATION, I am interested in {stock} / {vehicle}. Please send me more information."
  },

  /* ---------- Process ---------- */
  process: {
    heading: "From Purchase",
    headingGold: "to Delivery.",
    sub: "Six clear steps — one trusted partner from Japan to your country.",
    steps: [
      { num: "01", icon: "search", title: "Vehicle Selection / Purchase", text: "Customer selects a vehicle from our ready stock or provides their requirements for us to source a vehicle." },
      { num: "02", icon: "verify", title: "Vehicle Confirmation", text: "We confirm the vehicle information, condition, specifications and final price with the customer." },
      { num: "03", icon: "pay", title: "Payment", text: "Customer completes the agreed payment and we begin the export/shipping process." },
      { num: "04", icon: "docs", title: "Export Documentation", text: "We arrange the necessary export documentation and prepare the vehicle for shipment." },
      { num: "05", icon: "ship", title: "Shipping", text: "The vehicle is transported to the port and shipped to the customer's destination country." },
      { num: "06", icon: "pin", title: "Delivery", text: "The customer receives the shipping documents and the vehicle arrives at the destination port." }
    ]
  },

  /* ---------- Services ---------- */
  services: {
    eyebrow: "Our Services",
    heading: "One Partner for the",
    headingGold: "Entire Journey.",
    sub: "From auction halls in Japan to your destination port — we handle every step.",
    items: [
      { icon: "auction", title: "Japanese Auction Sourcing", text: "We source vehicles from major Japanese automobile auctions according to customer requirements." },
      { icon: "vehicle", title: "Ready Stock Vehicles", text: "Customers can purchase vehicles that are already available in our inventory." },
      { icon: "globe", title: "International Vehicle Export", text: "We arrange export procedures, documentation and international vehicle shipping." },
      { icon: "support", title: "Domestic Vehicle Sales", text: "Vehicle sales and sourcing services are also available for customers within Japan." },
      { icon: "ship", title: "Shipping & Export Support", text: "Support from vehicle purchase through port delivery and international shipment." }
    ],
    strip: ["Sedans", "SUVs", "Hybrids", "Electric", "Kei Cars", "Trucks & Vans", "Luxury & JDM Classics"]
  },

  /* ---------- Global Reach ---------- */
  global: {
    heading: "From Japan",
    headingGold: "to Your Country.",
    paragraph: "We source quality vehicles from across Japan and arrange export and shipping to customers worldwide. From vehicle purchase and documentation to port delivery and shipping, N.S. CORPORATION supports the entire process.",
    chips: ["Canada", "UAE", "Bangladesh", "Africa", "New Zealand", "+ Your Destination"],
    map: {
      originLabel: "JAPAN",
      routes: {
        nodes: [
          { x: 150, y: 110, label: "CANADA", labelY: 92 },
          { x: 405, y: 250, label: "UAE", labelY: 230 },
          { x: 495, y: 270, label: "BANGLADESH", labelY: 298 },
          { x: 355, y: 345, label: "AFRICA", labelY: 374 },
          { x: 660, y: 440, label: "NEW ZEALAND", labelY: 470 }
        ],
        origin: { x: 600, y: 170 }
      }
    }
  },

  /* ---------- Contact / Inquiry ---------- */
  contact: {
    heading: "Let's Find Your",
    headingGold: "Next Vehicle.",
    sub: "Tell us what you are looking for — we reply promptly with honest, clear guidance.",
    cards: [
      { label: "Phone", value: "+81 90-8410-5655", href: "tel:+819084105655", icon: "phone" },
      { label: "WhatsApp", value: "+81 90-8410-5655", href: "https://wa.me/819084105655", icon: "whatsapp" },
      { label: "Email", value: "nscorporation.jp@gmail.com", href: "mailto:nscorporation.jp@gmail.com", icon: "mail" },
      { label: "Location", value: "Japan", href: null, icon: "pin" }
    ],
    form: {
      submitLabel: "Send Inquiry",
      waFallbackNote: "Prefer WhatsApp? Message us directly and we will reply quickly."
    }
  },

  /* ---------- Bank / Payment information ---------- */
  bank: {
    heading: "Bank / Payment",
    headingGold: "Information.",
    sub: "Use only the account details below for payments to N.S. CORPORATION CO., LTD.",
    fields: [
      { label: "Account Name", value: "N.S.CORPORATION CO.,LTD" },
      { label: "Bank Name", value: "THE CHIBA KOGYO BANK, LTD." },
      { label: "Branch Name", value: "HEAD BRANCH" },
      { label: "Branch Code", value: "110" },
      { label: "SWIFT Code", value: "CHIKJPJT" },
      { label: "Account Type", value: "JPY Account" },
      { label: "Account Number", value: "1122400" },
      { label: "Branch Address", value: "Chiba-Shi, Mihamaku, Saiwaicho 2-1-2, Japan" }
    ],
    pendingLabel: "To be provided — please contact us directly",
    notice: "Please confirm our banking information directly with N.S. CORPORATION before making any payment. We will never notify customers of a change of bank account through an unofficial email address or third party."
  },

  /* ---------- Footer ---------- */
  footer: {
    tagline: "Japan-based automotive company specializing in Japanese vehicle sourcing, domestic sales and international vehicle exports. Serving customers worldwide since 2007.",
    motto: "Japan Quality. Global Trust.",
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "About Us", href: "#about" },
      { label: "Ready Stock", href: "#vehicles" },
      { label: "Recently Sold", href: "#vehicles?status=SOLD" },
      { label: "Services", href: "#services" },
      { label: "Payment Info", href: "#bank" },
      { label: "FAQ", href: "faq.html" },
      { label: "Contact", href: "#contact" }
    ]
  },

  /* ---------- FAQ page ---------- */
  faq: {
    heading: "Frequently Asked",
    headingGold: "Questions.",
    sub: "Everything customers usually ask before buying a vehicle from Japan. For anything else, message us on WhatsApp — we reply quickly.",
    items: [
      { q: "How do I buy a vehicle from N.S. CORPORATION?", a: "Choose a vehicle from our Ready Stock, or send us your requirements (make, model, year, budget) and we will source one from the Japanese auctions. Once the vehicle and final price are confirmed, you complete the payment and we begin the export process." },
      { q: "How do I pay? Is a deposit required?", a: "Payments are made by bank telegraphic transfer (T/T) to our company account — the details are on our Payment Information page. Usually full payment is required before the vessel departs Japan; for some markets a deposit with balance before shipping can be arranged." },
      { q: "Which currencies do you accept, and why do prices show in JPY?", a: "Our invoices are issued in Japanese Yen (JPY). The website can display approximate prices in USD, BDT and CAD for your convenience — but the exact amount you pay is always the JPY amount on your invoice, converted by your bank at that day's rate." },
      { q: "Do you ship to my country?", a: "We ship worldwide from Japan's major ports, both RoRo and container. Popular destinations include Canada, UAE, Bangladesh, Kenya, Tanzania, UK, Australia and New Zealand. Tell us your destination port and we will quote the shipping." },
      { q: "How long does shipping take?", a: "Vessel schedules vary by destination — typically 2 to 6 weeks after the vessel departs Japan. We book the earliest available vessel once payment and export documentation are complete, and keep you updated until arrival." },
      { q: "What do FOB prices include?", a: "FOB (Free On Board) includes the vehicle itself, export preparation, port charges and export documentation in Japan. It does not include import duty, taxes or clearance charges in your country." },
      { q: "What documents will I receive?", a: "You receive the Bill of Lading, commercial invoice, Japanese export certificate and — where required for your country — pre-shipment inspection certificates (such as JEVIC, JAAI or QISJ). We guide you on exactly what your customs needs." },
      { q: "Can I inspect the vehicle before it ships?", a: "Yes. We provide detailed photos and can arrange an independent third-party inspection (JEVIC, EAA or your chosen inspector) before shipment on request." },
      { q: "How do I know the vehicle condition is as described?", a: "Every auction-purchased vehicle comes with its original auction sheet, and the mileage and grade are verified. We describe vehicles honestly — if a car has flaws, we tell you before you pay." },
      { q: "Can you find a vehicle that is not in your stock?", a: "Yes — sourcing from Japan's major auctions is our core service. Send us your target vehicle, budget and destination, and we will send you matching options with auction grades and prices, usually within 24-48 hours." }
    ]
  }
};
