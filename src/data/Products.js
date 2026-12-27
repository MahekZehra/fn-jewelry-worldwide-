const products = [
  // =====================================================
  // ACCESSORIES KUNDAN CLUTCHES
  // =====================================================

  {
    id: 7,
    name: "Royal Kundan Clutch",
    priceAED: 150,
   
    salePriceAED: null,
    onSale: false,

    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/kundan-clutch-1.jpg",

    description:
      "A regal Kundan clutch with elegant traditional detailing and a refined finish. Perfect for weddings, festive celebrations and evening occasions.",

    details: {
      material: "Kundan & Artificial Stones",
      type: "Kundan Clutch",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 8,
    name: "Classic Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,

    category: "Accessories",
    subCategory: "Kundan Clutches",

    image: "/products/kundan-clutch-2.jpg",

    description:
      "A classic Kundan clutch with elegant traditional detailing and a polished finish. A graceful choice for festive, formal and special occasions.",

    details: {
      material: "Kundan & Artificial Stones",
      type: "Kundan Clutch",
      occasion: "Festive & Formal Events",
    },
  },

  {
    id: 9,
    name: "Luxury Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,

    category: "Accessories",
    subCategory: "Kundan Clutches",

    image: "/products/kundan-clutch-3.jpg",

    description:
      "A luxurious Kundan clutch with detailed embellishment and a statement finish. Perfect for weddings, receptions, festive celebrations and elegant evening looks.",

    details: {
      material: "Kundan & Artificial Stones",
      type: "Luxury Kundan Clutch",
      occasion: "Weddings & Evening Events",
    },
  },

  {
    id: 34,
    name: "Elegant Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,

    category: "Accessories",
    subCategory: "Kundan Clutches",

    image: "/products/kundan-clutch-4.jpg",

    description:
      "An elegant Kundan clutch featuring intricate traditional-inspired detailing and a sophisticated finish. Perfect for weddings, festive celebrations, formal events and evening occasions.",

    details: {
      material: "Kundan & Artificial Stones",
      type: "Elegant Kundan Clutch",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 125,
    name: "Royal Kundan Pearl Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/kundan-clutch-6.jpg",
    description:
      "A luxurious Kundan clutch featuring ornate embellishment and an elegant statement finish. Designed to complement bridal, festive and formal looks.",
    details: {
      material: "Kundan Work & Embellished Fabric",
      type: "Kundan Clutch",
      occasion: "Bridal & Festive Wear",
    },
  },

  {
    id: 126,
    name: "Signature Luxe Kundan Clutch",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/kundan-clutch-7.jpg",
    description:
      "A statement Kundan clutch crafted for elegant occasion dressing, with intricate detailing and a luxurious finish. A refined accessory for weddings and celebrations.",
    details: {
      material: "Kundan Work & Embellished Fabric",
      type: "Luxury Kundan Clutch",
      occasion: "Weddings & Special Occasions",
    },
  },

  
  // =====================================================
  // JEWELLERY  SETS
  // =====================================================

  {
    id: 13,
    name: "Elegant Jewellery Set",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-1.jpg",

    description:
      "An elegant artificial jewellery set with graceful detailing and a polished finish. Perfect for traditional, contemporary and special occasion styling.",

    details: {
      material: "Artificial Jewellery",
      type: "Jewellery Set",
      occasion: "Everyday & Special Occasions",
    },
  },

  
  // =====================================================
  // JEWELLERY  DESIGNER SETS
  // =====================================================

  {
    id: 27,
    name: "Royal Occasion Set",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-15.jpg",

    description:
      "A royal-inspired artificial jewellery set with luxurious detailing and an elegant finish. Perfect for brides, wedding guests and festive celebrations.",

    details: {
      material: "Artificial Jewellery",
      type: "Royal Designer Set",
      occasion: "Weddings & Grand Occasions",
    },
  },

  // =====================================================
  // JEWELLERY  EVERYDAY JEWELLERY
  // =====================================================

  {
    id: 17,
    name: "Pearl Grace Jewellery",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-5.jpg",

    description:
      "A delicate artificial jewellery design featuring elegant pearl-inspired detailing and a soft finish. Perfect for everyday, casual and semi-formal styling.",

    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Everyday Jewellery",
      occasion: "Everyday & Casual Wear",
    },
  },

  // =====================================================
  // JEWELLERY FESTIVE SETS
  // =====================================================

  {
    id: 18,
    name: "Festive Charm Set",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-6.jpg",

    description:
      "A beautiful artificial jewellery set with elegant festive detailing and a polished finish. Perfect for traditional outfits, celebrations, gatherings and special occasions.",

    details: {
      material: "Artificial Jewellery",
      type: "Jewellery Set",
      occasion: "Festive & Wedding Wear",
    },
  },

  // =====================================================
  // JEWELLERY TRADITIONAL SETS
  // =====================================================

  {
    id: 22,
    name: "Traditional Beauty Set",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-10.jpg",

    description:
      "A traditional-inspired artificial jewellery set with rich detailing and an elegant finish. Designed to complement festive, wedding and traditional occasion wear.",

    details: {
      material: "Artificial Jewellery",
      type: "Traditional Jewellery Set",
      occasion: "Festive & Wedding Wear",
    },
  },

  // =====================================================
  // JEWELLERY  STATEMENT JEWELLERY
  // =====================================================

  {
    id: 23,
    name: "Modern Statement Piece",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Turkish Style",

    image: "/products/jewellery-11.jpg",

    description:
      "A modern artificial jewellery piece with contemporary detailing and a polished finish. Ideal for parties, dinners and stylish special occasions.",

    details: {
      material: "Artificial Jewellery",
      type: "Statement Jewellery",
      occasion: "Party & Contemporary Wear",
    },
  },

  // =====================================================
  // JEWELLERY  NEW ARRIVALS
  // =====================================================
  
  {
    id: 33,
    name: "Luxury Charm Jewellery",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-19.jpg",

    description:
      "A luxurious artificial jewellery design created to add a refined statement to your look. Perfect for elegant styling, festive occasions and memorable evenings.",

    details: {
      material: "Artificial Jewellery",
      type: "Luxury Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  // =====================================================
  // JEWELLERY  â€” NEW TURKISH COLLECTION
  // =====================================================

  {
    id: 36,
    name: "Turkish Elegance Jewellery",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Turkish Style",

    image: "/products/jewellery-20.jpg",

    description:
      "A graceful artificial jewellery design inspired by elegant Turkish styling, featuring refined detailing and a polished finish. Perfect for adding a sophisticated touch to both traditional and contemporary looks.",

    details: {
      material: "Artificial Jewellery",
      type: "Turkish Style Jewellery",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 37,
    name: "Turkish Royal Jewellery",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Turkish Style",

    image: "/products/jewellery-21.jpg",

    description:
      "A sophisticated artificial jewellery piece with elegant Turkish-inspired detailing and a luxurious finish. Designed to complement festive celebrations, parties and special occasion outfits.",

    details: {
      material: "Artificial Jewellery",
      type: "Turkish Style Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 39,
    name: "Turkish Luxury Statement",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Turkish Style",

    image: "/products/jewellery-23.jpg",

    description:
      "A luxurious artificial jewellery design with striking Turkish-inspired detailing and an elegant statement finish. Perfect for weddings, celebrations, evening events and sophisticated styling.",

    details: {
      material: "Artificial Jewellery",
      type: "Turkish Style Statement Jewellery",
      occasion: "Weddings & Evening Events",
    },
  },

  // =====================================================
  // JEWELLERY  â€” NEW COLLECTION
  // =====================================================

  {
    id: 40,
    name: "Emerald Pearl Floral Earrings",
    priceAED: 99,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-24.jpg",

    description:
      "Elegant statement earrings featuring intricate emerald-green detailing, delicate pink accents and pearl-inspired elements. A graceful choice for festive celebrations, weddings and sophisticated occasion styling.",

    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Statement Earrings",
      occasion: "Festive & Wedding Wear",
    },
  },

  {
    id: 41,
    name: "Midnight Pearl Floral Earrings",
    priceAED: 99,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-25.jpg",

    description:
      "A sophisticated pair of statement earrings combining deep blue detailing, pink accents and elegant pearl-inspired elements. Perfect for evening events, festive occasions and special celebrations.",

    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Statement Earrings",
      occasion: "Festive & Evening Wear",
    },
  },

  {
    id: 43,
    name: "Pearl Heritage Necklace Set",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-27.jpg",

    description:
      "An elegant pearl-inspired necklace set paired with coordinated earrings and intricate decorative detailing. A refined statement for bridal, festive and formal styling.",

    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Necklace Set",
      occasion: "Bridal & Special Occasions",
    },
  },

  {
    id: 45,
    name: "Luxury Bridal Set",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-29.jpg",

    description:
      "A graceful pair of floral-inspired statement earrings with emerald-green stones, pearl detailing and delicate pink accents. Perfect for elegant traditional and festive styling.",

    details: {
      material: "Artificial Jewellery, Pearls & Stones",
      type: "Floral Statement Earrings",
      occasion: "Festive & Occasion Wear",
    },
  },

  // =====================================================
  // JEWELLERY  LATEST COLLECTION
  // =====================================================

  {
    id: 47,
    name: "Elegant Pearl Statement Jewellery",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-31.jpg",

    description:
      "An elegant artificial jewellery design featuring refined detailing and a sophisticated statement finish. Perfect for festive celebrations, weddings and special occasion styling.",

    details: {
      material: "Artificial Jewellery",
      type: "Statement Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 49,
    name: "Classic Pearl Elegance",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-33.jpg",

    description:
      "A sophisticated artificial jewellery piece featuring elegant pearl-inspired detailing and a refined finish. Perfect for weddings, festive occasions and evening styling.",

    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Pearl Jewellery",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 50,
    name: "Golden Heritage Jewellery",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-34.jpg",

    description:
      "A luxurious artificial jewellery design with ornate golden detailing and a graceful statement finish. Ideal for festive celebrations, weddings and formal occasions.",

    details: {
      material: "Artificial Jewellery",
      type: "Heritage Jewellery",
      occasion: "Wedding & Festive Wear",
    },
  },

  {
    id: 51,
    name: "Royal Statement Collection",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-35.jpg",

    description:
      "A statement artificial jewellery design with intricate embellishment and an elegant polished finish. Perfect for adding a luxurious touch to special occasion looks.",

    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 53,
    name: "Pearl Charm Collection",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-37.jpg",

    description:
      "An elegant artificial jewellery design enhanced with pearl-inspired accents and delicate detailing. A graceful choice for weddings, celebrations and evening occasions.",

    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Pearl Jewellery",
      occasion: "Weddings & Evening Wear",
    },
  },

  {
    id: 55,
    name: "Signature Luxury Jewellery",
    priceAED: 280,
    salePriceAED: null,
    onSale: false,

    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Pakistani Style",

    image: "/products/jewellery-39.jpg",

    description:
      "A luxurious artificial jewellery design featuring intricate detailing and an elegant statement finish. Perfect for weddings, festive celebrations and sophisticated evening looks.",

    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 70,
    name: "Emerald Flora Grace",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Indian Style",

    image: "/products/jewellery-42.jpg",

    description:
      "A graceful floral-inspired jewellery design with elegant emerald detailing and a polished finish. Perfect for traditional and festive styling.",
    details: {
      material: "Artificial Jewellery",
      type: "Floral Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 71,
    name: "Gold Rose Pearl Charm",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-43.jpg",

    description:
      "A sophisticated jewellery design combining rich gold and rose-inspired detailing with elegant pearl accents. A beautiful choice for special occasion dressing.",
    details: {
      material: "Artificial Jewellery, Pearls & Stones",
      type: "Pearl Jewellery",
      occasion: "Weddings & Evening Wear",
    },
  },

  {
    id: 72,
    name: "Regal Petal Jewellery",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-44.jpg",
    description:
      "An elegant floral jewellery design featuring intricate petal-inspired detailing and a luxurious statement finish. Designed for graceful festive looks.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Festive & Wedding Wear",
    },
  },

  {
    id: 73,
    name: "Ivory Black Heritage",
    priceAED: 55,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Pakistani Style",

    image: "/products/jewellery-45.jpg",

    description:
      "A timeless pearl-inspired jewellery design with refined traditional detailing. Perfect for creating an elegant and sophisticated occasion look.",
    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Heritage Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 74,
    name: "Ruby Gold Radiance",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Turkish Style",

    image: "/products/jewellery-46.jpg",
    
    description:
      "A refined statement jewellery design with soft ruby-gold inspired detailing and an elegant polished finish. Perfect for modern festive styling.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 75,
    name: "Majestic Floral Adornments",
    priceAED: 120,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Indian Style",

    image: "/products/jewellery-47.jpg",

    description:
      "A majestic floral-inspired jewellery design with intricate embellishment and a graceful statement appearance. Ideal for weddings and celebrations.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 76,
    name: "Classic Noor Collection",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Pakistani Style",
    
    image: "/products/jewellery-48.jpg",

    description:
      "A classic artificial jewellery collection with elegant traditional detailing and a sophisticated finish. Designed to complement timeless occasion wear.",
    details: {
      material: "Artificial Jewellery",
      type: "Classic Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 77,
    name: "Blush Pink Garden Statement",
    priceAED: 195,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-49.jpg",

    description:
      "A luxurious blush pink statement design inspired by elegant garden motifs and intricate traditional craftsmanship. Perfect for sophisticated festive looks.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 78,
    name: "Pearl Luxe Ensemble",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-50.jpg",

    description:
      "An elegant pearl-inspired jewellery ensemble with delicate detailing and a luxurious finish. A refined choice for bridal and formal styling.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Bridal & Special Occasions",
    },
  },

  {
    id: 79,
    name: "Royal Bloom Jewellery",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-51.jpg",

    description:
      "A graceful floral jewellery design with rich detailing and a polished royal finish. Perfect for adding an elegant statement to traditional outfits.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Festive & Wedding Wear",
    },
  },

  {
    id: 81,
    name: "Sapphire Grace Collection",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Indian Style",

    image: "/products/jewellery-53.jpg",

    description:
      "An elegant statement jewellery design featuring sapphire-inspired tones and intricate embellishment. Created for polished festive and evening styling.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Festive & Evening Wear",
    },
  },

  {
    id: 82,
    name: "Golden Petal Charm",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    origin: "Turkish Style",
  
    image: "/products/jewellery-54.jpg",

    description:
      "A delicate golden jewellery design inspired by elegant petals and refined decorative detailing. Perfect for graceful occasion styling.",
    details: {
      material: "Artificial Jewellery",
      type: "Floral Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 83,
    name: "Elegant Pearl Cascade",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    origin: "Pakistani Style",

    image: "/products/jewellery-55.jpg",

    description:
      "A refined pearl-inspired jewellery design featuring graceful cascading detailing and an elegant statement finish.",
    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Pearl Jewellery",
      occasion: "Weddings & Evening Wear",
    },
  },

  {
    id: 84,
    name: "Regal Pearl Jewellery",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Indian Style",

    image: "/products/jewellery-56.jpg",

    description:
      "A romantic pearl-inspired jewellery design with intricate embellishment and a graceful regal finish. Ideal for elegant festive and bridal looks.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Bridal & Festive Wear",
    },
  },

  {
    id: 85,
    name: "Luxe PearlHeritage",
    priceAED: 55,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Pakistani Style",

    image: "/products/jewellery-57.jpg",

    description:
      "A luxurious heritage-inspired jewellery design enhanced with emerald-toned detailing and an elegant traditional finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 86,
    name: "Golden Aura Collection",
    priceAED: 120,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/golden-aura-chandbali.webp",

    description:
      "A sophisticated golden jewellery design with elegant detailing and a luminous statement finish. Perfect for festive and formal occasions.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 87,
    name: "Pearl Garden Statement",
    priceAED: 120,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-59.jpg",

    description:
      "An elegant pearl jewellery design inspired by delicate garden motifs, featuring refined detailing and a sophisticated finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 88,
    name: "Royal Ruby Glow",
    priceAED: 55,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Indian Style",

    image: "/products/jewellery-60.jpg",

    description:
      "A glamorous bridal-inspired jewellery design with ornate detailing and a luxurious statement appearance. Created for unforgettable celebration looks.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Bridal Jewellery",
      occasion: "Bridal & Wedding Wear",
    },
  },

  {
    id: 89,
    name: "Classic Golden & Pearl Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-61.jpg",
    
    description:
      "A timeless combination of golden detailing and pearl-inspired accents, designed for elegant traditional and formal styling.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Jewellery Set",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 90,
    name: "Floral Noor Statement",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-62.jpg",

    description:
      "A graceful floral statement jewellery design with intricate detailing and a polished traditional finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 91,
    name: "Elegant stone Radiance",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-63.jpg",

    description:
      "A sophisticated jewellery design with stone-inspired accents and elegant traditional detailing, perfect for adding richness to occasion looks.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 92,
    name: "black Lotus Jewellery",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Necklaces",
    origin: "Indian Style",

    image: "/products/jewellery-64.jpg",

    description:
      "A refined lotus-inspired jewellery design featuring elegant black detailing and a graceful statement finish.",
    details: {
      material: "Artificial Jewellery",
      type: "Floral Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 93,
    name: "Pearl Princess Collection",
    priceAED: 50,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Pakistani Style",

    image: "/products/jewellery-65.jpg",

    description:
      "An elegant pearl-inspired collection with delicate embellishment and a feminine luxurious finish. Perfect for bridal and festive styling.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Bridal & Special Occasions",
    },
  },

  {
    id: 94,
    name: "Regal Emerald Bloom",
    priceAED: 280,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-66.jpg",

    description:
      "A luxurious emerald-inspired floral jewellery design with intricate detailing and an elegant regal finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 95,
    name: "Vintage Golden Elegance",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Turkish Style",

    image: "/products/jewellery-67.jpg",

    description:
      "A timeless vintage-inspired jewellery design featuring ornate golden detailing and a sophisticated finish in a pair of elegeant bangles.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Formal & Special Occasions",
    },
  },

  {
    id: 96,
    name: "Royal Pearl Cascade",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-68.jpg",

    description:
      "A graceful royal pearl-inspired design featuring elegant cascading details and a luxurious statement finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Weddings & Evening Wear",
    },
  },

  {
    id: 97,
    name: "Golden Heritage Glow",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Jewellery",
    origin: "Indian Style",

    image: "/products/jewellery-69.jpg",

    description:
      "A rich heritage-inspired jewellery design with intricate golden detailing and an elegant traditional appearance.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 98,
    name: "Blush Stone Statement",
    priceAED: 50,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Pakistani Style",

    image: "/products/jewellery-70.jpg",

    description:
      "A feminine statement jewellery design featuring soft blush-toned stone detailing and a refined polished finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 99,
    name: "Luxe Floral Heritage",
    priceAED: 60,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    origin: "Indian Style",

    image: "/products/jewellery-71.jpg",

    description:
      "A luxurious floral heritage design with intricate embellishment and an elegant statement finish, ideal for traditional occasion wear.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 100,
    name: "Pearl Majesty Collection",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-72.jpg",

    description:
      "A majestic pearl-inspired jewellery collection with elegant detailing and a sophisticated luxurious finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Bridal & Formal Wear",
    },
  },

  {
    id: 101,
    name: "Golden Rose Statement",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Indian Style",

    image: "/products/jewellery-73.jpg",

    description:
      "A beautiful golden rose-inspired jewellery design featuring elegant floral detailing and a refined statement finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 102,
    name: "Multicolor Garden Luxe",
    priceAED: 80,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-74.jpg",

    description:
      "A luxurious emerald-inspired jewellery design with garden-style detailing and a sophisticated statement appearance.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 103,
    name: "Classic Royal Adornment",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Indian Style",

    image: "/products/jewellery-75.jpg",

    description:
      "A classic royal-inspired jewellery design with elegant traditional detailing and a polished statement finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Traditional Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 104,
    name: "Pearl & Petal Elegance",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-76.jpg",

    description:
      "A delicate combination of pearl-inspired accents and floral detailing, created for graceful and feminine occasion styling.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Floral Pearl Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 106,
    name: "Regal Stone Collection",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Necklaces",
    origin: "Pakistani Style",

    image: "/products/jewellery-78.jpg",

    description:
      "A regal statement collection featuring intricate stone-inspired detailing and a polished luxurious finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 107,
    name: "Noor Luxe Jewellery",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Necklaces",
    origin: "Indian Style",
    
    image: "/products/jewellery-79.jpg",

    description:
      "An elegant luxe jewellery design with refined detailing and a sophisticated statement finish for special occasions.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 108,
    name: "Royal Floral Cascade",
    priceAED: 120,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-80.jpg",

    description:
      "A graceful cascading floral jewellery design with intricate detailing and an elegant royal finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 109,
    name: "Elegant Golden Bloom",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-81.jpg",

    description:
      "A sophisticated golden floral-inspired jewellery design with intricate embellishment and a luxurious polished finish.",
    details: {
      material: "Artificial Jewellery",
      type: "Floral Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 110,
    name: "Pearl Heritage Statement",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Pakistani Style",

    image: "/products/jewellery-82.jpg",

    description:
      "A luxurious pearl-inspired heritage design with ornate detailing and an elegant statement finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Heritage Jewellery",
      occasion: "Bridal & Formal Wear",
    },
  },

  {
    id: 111,
    name: "Majestic Noor Collection",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Indian Style",

    image: "/products/jewellery-83.jpg",

    description:
      "A majestic artificial jewellery design with refined traditional detailing and a sophisticated statement appearance.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Traditional Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 112,
    name: "Golden Petal Heritage",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-84.jpg",

    description:
      "An elegant heritage-inspired design combining golden petal detailing with a refined traditional finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 114,
    name: "Luxury Emerald Charm",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Pakistani Style",

    image: "/products/jewellery-86.jpg",

    description:
      "A luxurious emerald-inspired jewellery design with elegant stone detailing and a polished statement finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 115,
    name: "Classic Heritage Glow",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-87.jpg",

    description:
      "A classic heritage jewellery design with intricate detailing and a refined golden-inspired finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 116,
    name: "Royal Garden Jewellery",
    priceAED: 110,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Pakistani Style",

    image: "/products/jewellery-88.jpg",

    description:
      "A beautiful garden-inspired jewellery design with graceful floral detailing and an elegant royal finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 117,
    name: "Golden Pearl Majesty",
    priceAED: 120,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Indian Style",

    image: "/products/jewellery-89.jpg",

    description:
      "A luxurious golden and pearl-inspired jewellery design created for elegant bridal, festive and formal styling.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Bridal & Festive Wear",
    },
  },

  {
    id: 118,
    name: "Elegant Floral Noor",
    priceAED: 80,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Pakistani Style",

    image: "/products/jewellery-90.jpg",

    description:
      "A graceful floral jewellery design with delicate detailing and an elegant traditional finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Floral Jewellery",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 119,
    name: "Regal Luxe Statement",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-91.jpg",

    description:
      "A luxurious statement jewellery design featuring refined embellishment and a sophisticated regal finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 120,
    name: "Pearl Blossom Heritage",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    origin: "Pakistani Style",

    image: "/products/jewellery-92.jpg",

    isNewArrival: true,
    description:
      "An elegant pearl-inspired heritage design with delicate blossom detailing and a polished luxurious finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Pearl Jewellery",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 121,
    name: "Golden Aura Jewellery",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-93.jpg",

    isNewArrival: true,
    description:
      "A radiant golden-inspired jewellery design with elegant detailing and a sophisticated statement finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Luxury Jewellery",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 122,
    name: "Royal Stone Elegance",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Designer Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-94.jpg",

    isNewArrival: true,
    description:
      "A refined royal jewellery design featuring elegant stone-inspired embellishment and a luxurious statement finish.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Jewellery",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 123,
    name: "Signature Pearl Luxe",
    priceAED: 125,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Necklaces",
    origin: "Indian Style",

    image: "/products/jewellery-95.jpg",

    isNewArrival: true,
    description:
      "A signature luxury jewellery design enhanced with pearl-inspired detailing and an elegant polished finish.",
    details: {
      material: "Artificial Jewellery & Pearls",
      type: "Luxury Pearl Jewellery",
      occasion: "Bridal & Formal Wear",
    },
  },

  {
    id: 124,
    name: "Grand Floral Heritage",
    priceAED: 225,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    origin: "Pakistani Style",

    image: "/products/jewellery-96.jpg",

    isNewArrival: true,
    description:
      "A grand floral heritage-inspired jewellery design featuring intricate detailing and a luxurious statement finish. Perfect for weddings, festive celebrations and formal occasions.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Heritage Jewellery",
      occasion: "Weddings & Formal Events",
    },
  },

  {
    id: 128,
    name: "Meenakari Chandbali Jhumkas",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",

    image: "/products/jewellery-99.jpg",

    description:
      "Beautifully detailed Meenakari Chandbali Jhumkas featuring ruby-toned stones, delicate pearl accents and an intricate traditional design. Perfect for weddings, festive celebrations and special occasions.",
    details: {
      material: "Artificial Jewellery, Stones & Pearls",
      type: "Chandbali Jhumka Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 129,
    name: "Statement Bangle",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Indian Style",

    image: "/products/jewellery-97.jpg",

    description:
      "A statement bangle featuring intricate golden filigree detailing, floral-inspired accents and sparkling stone embellishments. An elegant accessory for parties, weddings and special celebrations.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Statement Bangle",
      occasion: "Parties & Special Occasions",
    },
  },

  {
    id: 130,
    name: "Traditional Gold Kada",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    origin: "Indian Style",

    image: "/products/jewellery-98.jpg",

    description:
      "A traditional gold-toned Kada adorned with intricate floral detailing and ruby-inspired stone accents. A timeless statement piece for festive gatherings, weddings and elegant occasion wear.",
    details: {
      material: "Artificial Jewellery & Stones",
      type: "Traditional Kada",
      occasion: "Weddings & Festive Wear",
    },
  },

  // =====================================================
  // GARMENTS Ã¢â‚¬â€ LAWN
  // =====================================================

  {
    id: 28,
    name: "Elegant Premium Lawn",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn 2 Piece",

    image: "/products/garment-1.jpg",

    description:
      "Premium Lawn fabric with a lightweight and breathable feel. This 3.5-yard single shirt piece is ideal for creating a stylish custom outfit for warm-weather wear.",

    details: {
      material: "Premium Lawn",
      fabricLength: "3.5 Yards",
      type: "Single Shirt Piece",
      occasion: "Everyday & Occasion Wear",
    },
  },

  {
    id: 29,
    name: "Luxury Lawn 2-Piece",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn Single Shirt Piece",

    image: "/products/garment-2.jpg",

    description:
      "A premium Lawn 2-piece fabric collection with a lightweight and breathable feel. The 6-yard material is ideal for elegant festive, summer and semi-formal styling.",

    details: {
      material: "Premium Lawn",
      fabricLength: "6 Yards",
      type: "2-Piece Fabric",
      occasion: "Festive & Formal Wear",
    },
  },

  // =====================================================
  // GARMENTS Ã¢â‚¬â€ NEW LAWN COLLECTION
  // =====================================================

  {
    id: 56,
    name: "Blush Brown Bloom Lawn",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn 3 Piece",

    image: "/products/garment-3.jpg",

    description:
      "A graceful premium Lawn fabric featuring an elegant printed design and a lightweight breathable feel. Perfect for creating a fresh and sophisticated warm-weather look. Currently out of stock, but this design can be made on order.",

    details: {
      material: "Premium Lawn",
      fabricLength: "3.5 Yards",
      type: "3-Piece Shirt Dupatta Trouser",
      occasion: "Everyday & Summer Wear",
    },
  },

  {
    id: 57,
    name: "Rose Garden Lawn",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn 2Piece",

    image: "/products/garment-4.jpg",

    description:
      "A beautifully detailed premium Lawn shirt piece designed with elegant floral-inspired styling. Lightweight, breathable and ideal for effortless seasonal dressing. Currently out of stock, but this design can be made on order.",

    details: {
      material: "Premium Lawn",
      fabricLength: "3.5 Yards",
      type: "2-Piece Fabric",
      occasion: "Everyday & Festive Wear",
    },
  },

  {
    id: 58,
    name: "Blue Garden Lawn",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn 3 Piece",

    image: "/products/garment-5.jpg",

    description:
      "An elegant premium Lawn fabric with refined detailing and a soft sophisticated aesthetic. Perfect for creating a graceful custom shirt for summer and festive styling.",

    details: {
      material: "Premium Lawn",
      fabricLength: "3.5 Yards",
      type: "3-Piece Shirt Dupatta Trouser",
      occasion: "Summer & Occasion Wear",
    },
  },

  {
    id: 59,
    name: "Wine Red Silk Kaftan",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Silk Kaftan",

    image: "/products/garment-6.jpg",

    description:
      "A premium silk kaftan collection featuring elegant seasonal detailing and a lightweight breathable texture. Ideal for polished everyday and semi-formal looks.",

    details: {
      material: "Premium Silk",
      fabricLength: "6 Yards",
      type: "Silk kaftan",
      occasion: "Summer & Semi-Formal Wear",
    },
  },

  {
    id: 60,
    name: "Grey Silver Silk Kaftan",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Silk Kaftan",

    image: "/products/garment-7.jpg",

    description:
      "A sophisticated premium Silk kaftan design with elegant decorative detailing. Designed for graceful festive, summer and semi-formal styling.",

    details: {
      material: "Premium Silk",
      fabricLength: "6 Yards",
      type: "Silk kaftan",
      occasion: "Festive & Semi-Formal Wear",
    },
  },

  {
    id: 61,
    name: "Royal Blossom Lawn",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Lawn 3 Piece",

    image: "/products/garment-8.jpg",

    description:
      "A luxurious premium Lawn 3-piece fabric collection with graceful detailing and a refined finish. Perfect for creating elegant festive and occasion-ready outfits.",

    details: {
      material: "Premium Lawn",
      fabricLength: "6 Yards",
      type: "3-Piece Shirt Dupatta Trouser",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 62,
    name: "Rose Pink Silk Kaftan",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,

    category: "Garments",
    subCategory: "Silk Kaftan",

    image: "/products/garment-9.jpg",

    description:
      "A premium statement Silk kaftan collection featuring sophisticated detailing and an elegant finish. Designed for stylish festive celebrations and special occasions.",

    details: {
      material: "Premium Silk",
      fabricLength: "6 Yards",
      type: "Silk kaftan",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 63,
    name: "Black Petal Lawn",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,
    category: "Garments",
    subCategory: "3 piece Lawn",
    image: "/products/garment-10.jpg",
    description:
      "A graceful premium lawn piece featuring a soft floral-inspired aesthetic and an elegant finish. A versatile choice for polished everyday and semi-formal styling.",
    details: {
      material: "Premium Lawn",
      fabricLength: "6 Yards",
      type: "3 Piece Shirt Dupatta Trouser",
      occasion: "Everyday & Semi-Formal Wear",
    },
  },

  {
    id: 64,
    name: "Red Mist Silk Kaftan",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Garments",
    subCategory: "Silk Kaftan",
    image: "/products/garment-11.jpg",
    description:
      "A refined Silk Kaftan designed with a feminine and sophisticated look and an effortless seasonal appeal. Perfect for creating an elegant day-to-evening wardrobe.",
    details: {
      material: "Premium Silk",
      fabricLength: "6 Yards",
      type: "Silk Kaftan",
      occasion: "Everyday & Semi-Formal Wear",
    },
  },

  {
    id: 65,
    name: "Blue Bloom Lawn",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,
    category: "Garments",
    subCategory: "3 Piece Lawn",
    image: "/products/garment-12.jpg",
    description:
      "An elegant premium lawn piece with a graceful floral-inspired character and timeless styling appeal. Ideal for refined seasonal looks.",
    details: {
      material: "Premium Lawn",
      fabricLength: "6 Yards",
      type: "Silk Kaftan",
      occasion: "Festive & Semi-Formal Wear",
    },
  },

  {
    id: 66,
    name: "Royal Blue Silk Kaftan",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Garments",
    subCategory: "Silk Kaftan",
    image: "/products/garment-13.jpg",
    description:
      "A sophisticated silk kaftan ensemble created for an effortless coordinated look. Its elegant styling makes it perfect for seasonal occasions.",
    details: {
      material: "Premium Silk",
      type: "Silk Kaftan",
      occasion: "Festive & Semi-Formal Wear",
    },
  },

  {
    id: 67,
    name: "Red Rose Silk Kaftan",
    priceAED: 400,
    salePriceAED: null,
    onSale: false,
    category: "Garments",
    subCategory: "Silk Kaftan",
    image: "/products/garment-14.jpg",
    description:
      "A premium Silk Kaftan ensemble with a graceful feminine aesthetic and elegant finish. Designed for polished festive and occasion dressing.",
    details: {
      material: "Premium Silk",
      type: "Silk Kaftan",
      occasion: "Festive & Occasion Wear",
    },
  },


  // =====================================================
  // NEW JEWELLERY SALE COLLECTION â€” NOVEMBER 2026
  // All catalogue prices are stored in AED.
  // =====================================================

  {
    id: 131,
    name: "Emerald Heritage Set",
    priceAED: 225,
    salePriceAED: 180,
    onSale: true,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    image: "/products/emerald-heritage-set.webp",
    description:
      "A traditional jewellery set featuring emerald-green stones, pearl embellishments and intricate gold-tone detailing. A striking choice for festive occasions and wedding looks.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Setting",
      type: "Traditional Necklace Set",
      occasion: "Festive Wear & Weddings",
    },
  },

  {
    id: 132,
    name: "Kundan Necklace Set",
    priceAED: 175,
    salePriceAED: 125,
    onSale: true,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    image: "/products/kundan-necklace-elegance.webp",
    description:
      "An elegant Kundan necklace set with radiant clear stones, floral detailing and a sophisticated two-tone finish. Designed for weddings, festive occasions and special gatherings.",
    details: {
      material: "Kundan-Style Stones & Gold-Tone Setting",
      type: "Kundan Necklace Set",
      occasion: "Weddings & Festive Occasions",
    },
  },

  {
    id: 133,
    name: "Ruby Glow Jewellery Set",
    priceAED: 200,
    salePriceAED: 150,
    onSale: true,
    category: "Jewellery",
    subCategory: "Designer Sets",
    image: "/products/ruby-glow-jewellery-set.webp",
    description:
      "A striking jewellery set featuring ruby-red stones, sparkling crystal accents and a modern, elegant design for weddings, parties and special occasions.",
    details: {
      material: "Artificial Ruby-Red Stones & Crystal-Style Accents",
      type: "Designer Necklace Set",
      occasion: "Weddings, Parties & Special Occasions",
    },
  },

  {
    id: 134,
    name: "Emerald Elegance Necklace Set",
    priceAED: 150,
    salePriceAED: 100,
    onSale: true,
    category: "Jewellery",
    subCategory: "Necklaces",
    image: "/products/emerald-elegance-necklace-set.webp",
    description:
      "A statement necklace set featuring emerald-tone stones and sparkling cubic-zirconia-style accents, accompanied by matching earrings. A refined choice for special occasions.",
    details: {
      material: "Emerald-Tone Artificial Stones & Crystal-Style Accents",
      type: "Necklace Set with Matching Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 135,
    name: "Multi-Colour Necklace Set",
    priceAED: 180,
    salePriceAED: 150,
    onSale: true,
    category: "Jewellery",
    subCategory: "Designer Sets",
    image: "/products/multi-colour-necklace-set.webp",
    description:
      "A graceful gold-tone necklace set adorned with multi-colour stones, shimmering details and delicate pearl drops, with matching earrings for a coordinated look.",
    details: {
      material: "Multi-Colour Artificial Stones & Pearl-Style Beads",
      type: "Designer Necklace Set with Matching Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 136,
    name: "Classic Kundan Necklace Set",
    priceAED: 180,
    salePriceAED: 110,
    onSale: true,
    category: "Jewellery",
    subCategory: "Necklaces",
    image: "/products/classic-kundan-necklace-set.webp",
    description:
      "A timeless Kundan necklace set featuring clear stones in a rich gold-tone finish, with a traditional and versatile design for festive and wedding looks.",
    details: {
      material: "Kundan-Style Clear Stones & Gold-Tone Setting",
      type: "Classic Kundan Necklace Set",
      occasion: "Festive Wear & Weddings",
    },
  },


  {
    id: 137,
    name: "Traditional Chandbali Jhumka",
    priceAED: 175,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    origin: "Indian Style",
    image: "/products/traditional-chandbali-jhumka.webp",
    description:
      "A statement pair of traditional Chandbali Jhumka earrings featuring intricate Kundan-style work, vibrant ruby and emerald-tone stones, and delicate pearl detailing. A graceful choice for weddings, festive celebrations and special occasions.",
    details: {
      material: "Artificial Jewellery, Kundan-Style Stones & Pearl Detailing",
      type: "Traditional Chandbali Jhumka Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },


  // =====================================================
  // NEW TRADITIONAL JEWELLERY SETS & KUNDAN CLUTCHES
  // Images 1â€“2: Traditional Sets | Images 3â€“6: Kundan Clutches
  // All prices are in AED.
  // =====================================================

  {
    id: 138,
    name: "Elegant Choker Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Indian Style",
    image: "/products/01_Elegant_Choker_Set.png",
    description:
      "An elegant champagne-tone choker set featuring lustrous pearl detailing, warm-toned stones and vibrant multicolour accents, paired with matching earrings. A graceful choice for weddings, festive celebrations and special occasions.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Setting",
      type: "Traditional Choker Set with Matching Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 139,
    name: "Heritage Torri Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    origin: "Indian Style",
    image: "/products/Heritage Torri Jewelry Collection.webp",
    description:
      "A traditional gold-tone jewellery set with pearl accents, colourful stone detailing and coordinated earrings. Designed to bring an elegant heritage-inspired finish to festive and special-occasion looks.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Setting",
      type: "Traditional Jewellery Set",
      occasion: "Festive Wear & Special Occasions",
    },
  },

  {
    id: 140,
    name: "Statement Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/03_Statement_Clutch.png",
    description:
      "A statement gold-tone clutch embellished with intricate stonework, mirror-inspired detailing and a decorative finish. A striking accessory for weddings, festive occasions and special events.",
    details: {
      material: "Embellished Artificial Stones & Gold-Tone Setting",
      type: "Kundan Clutch",
      occasion: "Weddings & Festive Occasions",
    },
  },

  {
    id: 141,
    name: "Royal Jewel Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/04_Royal_Jewel_Clutch.png",
    description:
      "A regal gold-tone clutch featuring ornate pearl accents, rich jewel-tone stones and intricate decorative craftsmanship. Perfect for weddings, formal events and festive celebrations.",
    details: {
      material: "Embellished Artificial Stones & Pearl-Style Beads",
      type: "Kundan Clutch",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 142,
    name: "Butterfly Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/05_Butterfly_Clutch.png",
    description:
      "A distinctive butterfly-shaped clutch with detailed gold-tone embellishment and sparkling stonework. A playful statement accessory for weddings, parties and festive occasions.",
    details: {
      material: "Embellished Artificial Stones & Gold-Tone Setting",
      type: "Butterfly Kundan Clutch",
      occasion: "Weddings, Parties & Festive Occasions",
    },
  },

  {
    id: 143,
    name: "Gold Statement Kundan Clutch",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Accessories",
    subCategory: "Kundan Clutches",
    image: "/products/06_Statement_Clutch_Gold.png",
    description:
      "An elegant gold statement clutch with intricate embellished detailing and a refined finish. Designed to complement wedding outfits, festive looks and special evening occasions.",
    details: {
      material: "Embellished Artificial Stones & Gold-Tone Setting",
      type: "Kundan Clutch",
      occasion: "Weddings & Special Occasions",
    },
  },

    // NEW F&A COLLECTIVE PRODUCTS

  {
    id: 144,
    name: "F&A Collective Statement Earrings",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/FA_Collective_Image_09_Original_Logo_TopRight.png",
    description: "Elegant statement earrings for festive and special occasions.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 145,
    name: "Luxury Statement Bangles",
    priceAED: 125,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    image: "/products/Luxury Statement Bracelet Showcase.webp",
    description: "Elegant statement bangles for special occasions.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Bangles",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 146,
    name: "Emerald Elegance Jewellery Set",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/Emerald Elegance Jewellery Set.webp",
    description: "An elegant jewellery set for special occasions.",
    details: {
      material: "Artificial Jewellery",
      type: "Jewellery Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 147,
    name: "F&A Collective Jewellery Set",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/FA_Collective_Image_06_Corrected.png",
    description: "An elegant jewellery set for festive styling.",
    details: {
      material: "Artificial Jewellery",
      type: "Sets",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 148,
    name: "Heritage Pearl Allah Pendant",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/Heritage Pearl Necklace Campaign.webp",
    description: "An elegant pearl-inspired Allah pendant necklace.",
    details: {
      material: "Artificial Jewellery",
      type: "Allah Pendant",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 149,
    name: "Elegant Allah Calligraphy Pendant",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/Elegant Allah Calligraphy Pendant Advertisement.webp",
    description: "An elegant Allah calligraphy pendant necklace.",
    details: {
      material: "Artificial Jewellery",
      type: "Allah Pendant",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 150,
    name: "F&A Collective Pearl Pendant",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/F&A Collective Pearl Pendant Editorial.webp",
    description: "A graceful pearl pendant necklace.",
    details: {
      material: "Artificial Jewellery",
      type: "Allah Pendant",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 151,
    name: "F&A Collective Allah Pendant",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/FA_Collective_Image_02_Corrected.png",
    description: "An elegant Allah pendant for everyday and special wear.",
    details: {
      material: "Artificial Jewellery",
      type: "Allah Pendant",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 152,
    name: "Pearl Allah Pendant Necklace",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/Pearl Allah Pendant Necklace Ad.webp",
    description: "An elegant pearl Allah pendant necklace.",
    details: {
      material: "Artificial Jewellery & Pearl Detailing",
      type: "Allah Pendant",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 153,
    name: "Pearl Floral Necklace Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-100.jpg",
    description: "A graceful pearl necklace set with delicate floral detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Necklace Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 154,
    name: "Traditional Statement Earrings",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-101.jpg",
    description: "Traditional gold-tone statement earrings with intricate detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 155,
    name: "Elegant Long Jhumka Earrings",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-102.jpg",
    description: "Elegant long drop earrings with ornate circular detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Long Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 156,
    name: "Classic Gold-Tone Long Earrings",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-103.jpg",
    description: "Classic gold-tone long earrings with a refined traditional finish.",
    details: {
      material: "Artificial Jewellery",
      type: "Long Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 157,
    name: "Royal Necklace Set",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-104.jpg",
    description: "A royal-inspired necklace set with coordinated statement earrings.",
    details: {
      material: "Artificial Jewellery",
      type: "Necklace Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 158,
    name: "Traditional Kundan Teeka Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-105.jpg",
    description: "A traditional kundan-inspired jewellery set with matching pieces.",
    details: {
      material: "Artificial Jewellery",
      type: "Traditional Set",
      occasion: "Weddings & Festive Occasions",
    },
  },

  {
    id: 159,
    name: "Ruby Accent Statement Earrings",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-106.jpg",
    description: "Statement earrings featuring rich ruby-toned accents.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 160,
    name: "Emerald Accent Statement Earrings",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-107.jpg",
    description: "Statement earrings featuring vibrant emerald-toned accents.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 161,
    name: "Multicolour Traditional Jhumka Earrings",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-108.jpg",
    description: "Colourful traditional jhumka earrings with ornate detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Jhumka Earrings",
      occasion: "Weddings & Festive Occasions",
    },
  },

  {
    id: 162,
    name: "Elegant Occasion Earrings",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-109.jpg",
    description: "Elegant occasion earrings styled for a graceful statement look.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Special Occasions",
    },
  },

  {
    id: 163,
    name: "Pearl Kundan Jewellery Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-110.jpg",
    description: "A pearl and kundan-inspired jewellery set with coordinated details.",
    details: {
      material: "Artificial Jewellery",
      type: "Jewellery Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 164,
    name: "Ruby Classic Earrings",
    priceAED: 80,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-111.jpg",
    description: "Classic ruby-toned statement earrings with traditional detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 165,
    name: "Emerald Pearl Jewellery Set",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-112.jpg",
    description: "An elegant emerald-toned jewellery set with pearl detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Jewellery Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 166,
    name: "Floral Stone Necklace Set",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-113.jpg",
    description: "A floral stone necklace set with coordinated statement accents.",
    details: {
      material: "Artificial Jewellery",
      type: "Necklace Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 167,
    name: "Peacock Blue Necklace Set",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-114.jpg",
    description: "A peacock-blue necklace set with matching earrings and detailed accents.",
    details: {
      material: "Artificial Jewellery",
      type: "Necklace Set",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 168,
    name: "Turkish Statement Bangle",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangles",
    image: "/products/jewellery-115.jpg",
    description: "An ornate Turkish-inspired statement bangle with intricate embellishment.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Bangle",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 169,
    name: "Classic Turkish Bangle",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangles",
    image: "/products/jewellery-116.jpg",
    description: "A Turkish-inspired bangle with a detailed traditional design.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Bangle",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 170,
    name: "Emerald Statement Ring",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    image: "/products/jewellery-117.jpg",
    description: "A bold statement ring featuring an emerald-toned centre detail.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Ring",
      occasion: "Special Occasions",
    },
  },

  {
    id: 171,
    name: "Pearl Necklace Set",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-118.jpg",
    description: "A timeless pearl necklace set with matching earrings and elegant detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Necklace Set",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 172,
    name: "Golden Floral Statement Earrings",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-119.jpg",
    description: "Golden floral statement earrings with intricate decorative detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 173,
    name: "Ruby Floral Statement Earrings",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-120.jpg",
    description: "Ruby-toned floral statement earrings with ornate gold-tone detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 174,
    name: "Turkish Embellished Bangle",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangles",
    image: "/products/jewellery-121.jpg",
    description: "An embellished Turkish-inspired statement bangle with an ornate finish.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Bangle",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 175,
    name: "Pink Floral Statement Earrings",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-122.jpg",
    description: "Pink floral statement earrings with colourful stone accents.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 176,
    name: "Multicolour Kundan Hoop Earrings",
    priceAED: 250,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Sets",
    image: "/products/jewellery-123.jpg",
    description: "Multicolour kundan-inspired hoop earrings with a playful traditional design.",
    details: {
      material: "Artificial Jewellery",
      type: "Hoop Earrings",
      occasion: "Everyday & Festive Occasions",
    },
  },

  {
    id: 177,
    name: "Floral Cocktail Ring",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Rings",
    image: "/products/jewellery-124.jpg",
    description: "A floral cocktail ring with rich pink-toned stone detailing.",
    details: {
      material: "Artificial Jewellery",
      type: "Statement Ring",
      occasion: "Special Occasions",
    },
  }
,{
    id: 178,
    name: "Noor-e-Kaaba Calligraphy Pendant",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/jewellery-125.jpg",
    description: "A graceful Allah calligraphy pendant set featuring an elegant blue and gold-toned design, complemented by a delicate pearl-style necklace and matching earrings. A meaningful statement for everyday elegance and special occasions.",
    details: {
      material: "Artificial Jewellery, Pearl-Style Beads & Gold-Tone Detailing",
      type: "Allah Calligraphy Pendant Set",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 179,
    name: "Midnight Noor Allah Pendant Set",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Allah's Pandents",
    image: "/products/jewellery-126.jpg",
    description: "An elegant Allah calligraphy pendant design featuring a rich gold-tone finish and a beautifully detailed central motif. Paired with a coordinated necklace and earrings, this set brings timeless charm to meaningful occasion styling.",
    details: {
      material: "Artificial Jewellery & Gold-Tone Detailing",
      type: "Allah Pendant Necklace Set",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 180,
    name: "Royal Kundan Chandbali Earrings",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-127.jpg",
    description: "Luxurious Chandbali earrings featuring intricate Kundan-style embellishment and a graceful traditional silhouette. A statement design created to complement bridal outfits, festive ensembles and grand celebrations.",
    details: {
      material: "Pure Kundan Gold Plated",
      type: "Kundan Chandbali Earrings",
      occasion: "Bridal, Wedding & Festive Wear",
    },
  },

  {
    id: 181,
    name: "Royal Ruby Heritage Earrings",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-128.jpg",
    description: "Bold traditional-inspired statement earrings featuring intricate golden detailing and ornate circular motifs. Designed to add a regal finishing touch to festive outfits, wedding looks and evening celebrations.",
    details: {
      material: "Artificial Jewellery & Gold-Tone Detailing",
      type: "Traditional Statement Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 182,
    name: "Midnight Bloom Botanical Earrings",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-129.jpg",
    description: "Elegant botanical-inspired drop earrings featuring delicate gold-tone leaf detailing and deep blue accents. A distinctive design for adding a graceful touch to both daytime and evening outfits.",
    details: {
      material: "Artificial Jewellery & Gold-Tone Detailing",
      type: "Botanical Drop Earrings",
      occasion: "Casual, Festive & Evening Wear",
    },
  },

  {
    id: 183,
    name: "Emerald Ruby Royal Jhumkas",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-130.jpg",
    description: "A beautiful pair of traditional jhumka earrings adorned with colourful stone accents, intricate golden detailing and elegant hanging elements. Perfect for creating a rich traditional look at weddings and festive celebrations.",
    details: {
      material: "Artificial Stones & Gold-Tone Detailing",
      type: "Traditional Jhumka Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 184,
    name: "Golden Botanical Pearl Earrings",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-131.jpg",
    description: "Delicate botanical-inspired earrings featuring elegant golden floral motifs and pearl-style detailing. A feminine and versatile design for graceful everyday styling and special occasions.",
    details: {
      material: "Artificial Jewellery & Pearl-Style Detailing",
      type: "Floral Pearl Earrings",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 185,
    name: "Royal Multicolour Pearl Necklace Set",
    priceAED: 350,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    image: "/products/jewellery-132.jpg",
    description: "A grand traditional necklace set featuring elaborate golden detailing, colourful stone accents and graceful pearl-style embellishments. A beautiful statement ensemble for weddings, festive celebrations and traditional occasions.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Detailing",
      type: "Traditional Necklace Set",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 186,
    name: "Kundan Pearl Heritage Set",
    priceAED: 350,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Traditional Sets",
    image: "/products/jewellery-133.jpg",
    description: "An elegant traditional jewellery set with a beautifully detailed necklace, matching earrings and coordinated ornamental accents. Its rich gold-tone finish and pearl-inspired detailing make it perfect for wedding and festive styling.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Detailing",
      type: "Traditional Jewellery Set",
      occasion: "Weddings & Special Occasions",
    },
  },

  {
    id: 187,
    name: "Noor-e-Zevar Pearl Jhumar",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-134.jpg",
    description: "A striking traditional jhumar-inspired statement design featuring cascading pearl-style embellishments and colourful decorative accents. An eye-catching choice for festive and traditional ensembles.",
    details: {
      material: "Artificial Stones & Pearl-Style Beads",
      type: "Jhumar-Style Statement Earrings",
      occasion: "Festive & Traditional Wear",
    },
  },

  {
    id: 188,
    name: "Champagne Crystal Long Earrings",
    priceAED: 180,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-135.jpg",
    description: "Elegant long earrings featuring champagne-toned crystal-inspired detailing and a beautifully elongated silhouette. A sophisticated accessory for evening outfits, formal gatherings and special celebrations.",
    details: {
      material: "Artificial Crystal-Style Stones & Gold-Tone Detailing",
      type: "Long Statement Earrings",
      occasion: "Formal & Evening Wear",
    },
  },

  {
    id: 189,
    name: "Gold-Plated Turquoise Heritage Earrings",
    priceAED: 300,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-136.jpg",
    description: "Ornate statement earrings featuring vibrant turquoise-inspired stones, intricate golden detailing and a traditional heritage silhouette. Designed to bring colour and elegance to wedding and festive looks.",
    details: {
      material: "Artificial Stones & Gold-Tone Detailing",
      type: "Heritage Statement Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 190,
    name: "Celestial Silver Statement Earrings",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-137.jpg",
    description: "Radiant floral starburst earrings featuring shimmering silver-tone detailing and an elegant crystal-inspired finish. A sophisticated statement accessory for parties, celebrations and evening styling.",
    details: {
      material: "Artificial Crystal-Style Stones & Silver-Tone Detailing",
      type: "Floral Statement Earrings",
      occasion: "Parties & Special Occasions",
    },
  },

  {
    id: 191,
    name: "Aqua Crystal Statement Earrings",
    priceAED: 110,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-138.jpg",
    description: "Elegant statement earrings featuring luminous aqua-blue rectangular stones framed with sparkling crystal-inspired accents. A graceful choice for adding a fresh pop of colour to party and occasion outfits.",
    details: {
      material: "Artificial Aqua Stones & Crystal-Style Accents",
      type: "Aqua Statement Earrings",
      occasion: "Parties & Special Occasions",
    },
  },

  {
    id: 192,
    name: "Royal Chandbali Crystal Earrings",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-139.jpg",
    description: "Beautiful chandelier-style earrings featuring intricate silver-tone embellishment and delicate dangling details. Their timeless traditional-inspired design makes them ideal for weddings and elegant celebrations.",
    details: {
      material: "Artificial Stones & Silver-Tone Detailing",
      type: "Chandbali Statement Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 193,
    name: "Turquoise Luxe Statement Bangles",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Statement Bangels",
    image: "/products/jewellery-140.jpg",
    description: "A bold gold-tone statement bangle featuring elegant turquoise-inspired accents and intricate decorative detailing. Designed to elevate traditional outfits and add a luxurious touch to festive styling.",
    details: {
      material: "Artificial Stones & Gold-Tone Detailing",
      type: "Statement Bangle",
      occasion: "Festive & Traditional Wear",
    },
  },

  {
    id: 194,
    name: "Emerald Floral Luxe Earrings",
    priceAED: 125,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-141.jpg",
    description: "Elegant floral statement earrings featuring emerald-inspired green accents and sparkling decorative details. A graceful design for adding a refined touch to festive outfits and special occasions.",
    details: {
      material: "Artificial Stones & Gold-Tone Detailing",
      type: "Floral Statement Earrings",
      occasion: "Festive & Special Occasions",
    },
  },

  {
    id: 195,
    name: "Blush Pearl Crescent Earrings",
    priceAED: 125,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-142.jpg",
    description: "Chic crescent-shaped statement earrings adorned with soft blush-pink accents and pearl-style embellishments. A charming choice for feminine, contemporary and occasion styling.",
    details: {
      material: "Artificial Stones & Pearl-Style Detailing",
      type: "Crescent Statement Earrings",
      occasion: "Parties & Special Occasions",
    },
  },

  {
    id: 196,
    name: "Blush Floral Crystal Studs",
    priceAED: 100,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-143.jpg",
    description: "Delicate floral stud earrings featuring soft blush-pink crystal-inspired accents arranged in an elegant flower motif. A lovely finishing touch for everyday elegance and special occasions.",
    details: {
      material: "Artificial Crystal-Style Stones",
      type: "Floral Stud Earrings",
      occasion: "Everyday & Special Occasions",
    },
  },

  {
    id: 197,
    name: "Pearl & Crystal Golden Hoops",
    priceAED: 125,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-144.jpg",
    description: "Elegant golden hoop-style earrings embellished with pearl-inspired accents and sparkling crystal details. A timeless statement design that pairs beautifully with both traditional and modern outfits.",
    details: {
      material: "Artificial Stones, Pearl-Style Beads & Gold-Tone Detailing",
      type: "Statement Hoop Earrings",
      occasion: "Festive & Formal Wear",
    },
  },

  {
    id: 198,
    name: "Aqua Green Royal Drop Earrings",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-145.jpg",
    description: "Graceful drop earrings featuring aqua-green stone accents, delicate golden detailing and an elegant elongated silhouette. A sophisticated accessory for celebrations, formal events and evening looks.",
    details: {
      material: "Artificial Aqua Stones & Gold-Tone Detailing",
      type: "Drop Statement Earrings",
      occasion: "Festive & Evening Wear",
    },
  },

  {
    id: 199,
    name: "Mint Green Chandbali Earrings",
    priceAED: 200,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-146.jpg",
    description: "Beautiful Chandbali-inspired earrings featuring mint-green accents, delicate floral motifs and intricate gold-tone detailing. A graceful statement piece for traditional celebrations and wedding occasions.",
    details: {
      material: "Artificial Stones & Gold-Tone Detailing",
      type: "Chandbali Earrings",
      occasion: "Weddings & Festive Wear",
    },
  },

  {
    id: 200,
    name: "Golden Floral Statement Studs",
    priceAED: 150,
    salePriceAED: null,
    onSale: false,
    category: "Jewellery",
    subCategory: "Earrings",
    image: "/products/jewellery-147.jpg",
    description: "Beautiful floral statement stud earrings featuring intricate golden detailing and a delicate layered flower-inspired design. An elegant finishing touch for festive outfits, parties and special occasions.",
    details: {
      material: "Artificial Jewellery & Gold-Tone Detailing",
      type: "Floral Statement Stud Earrings",
      occasion: "Festive & Special Occasions",
    },
  },
];
export default products;



