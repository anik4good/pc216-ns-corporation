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
      { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/n.s.corporation_?hvrq=MnJrYXZrdG9nMmRs" },
      { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1ErefXTSns/?mibextid=wwXIfr" },
      { icon: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@n.s.corporation?_r=1&_t=ZS-9BxufmOeQ0j" },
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
      { label: "Home", href: "index.html", page: "home" },
      { label: "Products", href: "products.html", page: "products" },
      { label: "Services", href: "services.html", page: "services" },
      { label: "Payment Info", href: "payment.html", page: "payment" },
      { label: "FAQ", href: "faq.html", page: "faq" },
      { label: "Contact", href: "contact.html", page: "contact" }
    ],
    cta: { label: "Get a Quote", href: "contact.html" }
  },

  /* ---------- Photo banners at the top of each inner page ----------
     Placeholder photos (Unsplash) — replace with the company's own
     photos by dropping files in assets/img/ and changing src.        */
  pageHeros: {
    products: {
      eyebrow: "Products",
      title: "Our Vehicle",
      titleGold: "Stock.",
      sub: "Quality Japanese vehicles ready for export — browse the stock, then see how we take it from purchase to delivery.",
      slides: [
        { src: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1800&q=70", alt: "Japanese SUV parked outdoors" },
        { src: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1800&q=70", alt: "SUV in a snowy landscape" },
        { src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=70", alt: "Cars lined up in a garage" }
      ]
    },
    services: {
      eyebrow: "Services",
      title: "What We",
      titleGold: "Do.",
      sub: "Auction sourcing, ready stock, export documentation and international shipping — handled by one team in Japan.",
      slides: [
        { src: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800&q=70", alt: "Cargo ship at a port with cranes" },
        { src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1800&q=70", alt: "Shipping containers at a port" },
        { src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1800&q=70", alt: "Truck on the road" }
      ]
    },
    payment: {
      eyebrow: "Payment Info",
      title: "Payment",
      titleGold: "Information.",
      sub: "Secure bank transfer (T/T) directly to our company account in Japan.",
      slides: [
        { src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1800&q=70", alt: "Business handshake" },
        { src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1800&q=70", alt: "Businessman in a suit" }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in",
      titleGold: "Touch.",
      sub: "Tell us what you are looking for — we reply quickly on WhatsApp and email.",
      slides: [
        { src: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1800&q=70", alt: "Driver at the wheel" },
        { src: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1800&q=70", alt: "Dark car silhouette" }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions &",
      titleGold: "Answers.",
      sub: "Buying a vehicle from Japan, explained step by step.",
      slides: [
        { src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1800&q=70", alt: "Car on an open road" },
        { src: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=1800&q=70", alt: "Car on a coastal road" }
      ]
    }
  },

  /* ---------- Background photos behind page sections (placeholders) ---------- */
  backgrounds: {
    about: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1800&q=60",
    global: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800&q=60",
    services: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1800&q=60",
    vehicles: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=60",
    contact: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1800&q=60",
    bank: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1800&q=60",
    faq: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=1800&q=60"
  },

  /* ---------- Home: photo band with links to the other pages ---------- */
  homeBand: {
    title: "Ready to Find",
    titleGold: "Your Next Vehicle?",
    sub: "Browse our current stock, or tell us what you need and we will source it from the Japanese auctions.",
    bg: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=2000&q=70",
    ctas: [
      { label: "View Products", href: "products.html", style: "gold" },
      { label: "Our Services", href: "services.html", style: "ghost" },
      { label: "Contact Us", href: "contact.html", style: "ghost" }
    ]
  },

  /* ---------- Hero ---------- */
  hero: {
    title: "Japanese Vehicles.",
    titleGold: "Sourced & Shipped Worldwide.",
    sub: "Quality Japanese vehicles sourced directly from Japan for customers around the world. From vehicle selection to international shipping, N.S. CORPORATION handles the process from purchase to delivery.",
    primaryCta: { label: "Contact Us", href: "contact.html" },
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
      { label: "Home", href: "index.html" },
      { label: "About Us", href: "index.html#about" },
      { label: "Products", href: "products.html" },
      { label: "Recently Sold", href: "products.html#vehicles?status=SOLD" },
      { label: "Services", href: "services.html" },
      { label: "Payment Info", href: "payment.html" },
      { label: "FAQ", href: "faq.html" },
      { label: "Contact", href: "contact.html" }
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
