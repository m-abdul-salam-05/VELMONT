/**
 * Curated men's gift sets for VELMONT.
 * Bundle prices reflect real savings compared against individual mock retail prices.
 */

export const GIFT_SETS = [
  {
    id: 'gs-01',
    slug: 'watch-and-leather-wallet-set',
    name: 'Watch & Leather Wallet Set',
    categoryName: 'Gift Sets',
    isGiftSet: true,
    price: 15200,
    originalPrice: 17300, // 11,500 + 5,800
    image: '/images/editorial-story.jpg',
    packaging: 'Matte espresso rigid presentation box with custom insert',
    availability: 'In Stock',
    shortDescription:
      'Our most balanced daily pairing — timeless watch proportion meets a classic cognac bi-fold.',
    contents: [
      "Classic Men's Quartz Watch",
      'Genuine Leather Bi-Fold Wallet (Cognac)',
      'VELMONT Rigid Gift Box & Care Card',
    ],
    includedIds: ['w-01', 'wl-02'],
    idealFor: 'Birthdays, promotions, and anniversary gifting.',
  },
  {
    id: 'gs-02',
    slug: 'wallet-and-belt-set',
    name: 'Wallet & Belt Essentials Set',
    categoryName: 'Gift Sets',
    isGiftSet: true,
    price: 9800,
    originalPrice: 11400, // 5,200 + 6,200
    image: '/images/gift-complete-box.jpg',
    packaging: 'Ribboned espresso keepsake box ready for handover',
    availability: 'In Stock',
    shortDescription:
      'Two foundational everyday pieces harmonized in deep espresso and dark chocolate tones.',
    contents: [
      'Reversible Leather Belt (Black / Espresso)',
      "Classic Men's Leather Wallet (Chocolate)",
      'VELMONT Ribboned Presentation Box',
    ],
    includedIds: ['b-01', 'wl-06'],
    idealFor: 'Fathers, husbands, and understated Eid gifting.',
  },
  {
    id: 'gs-03',
    slug: 'executive-accessories-set',
    name: 'Executive Accessories Set',
    categoryName: 'Gift Sets',
    isGiftSet: true,
    price: 8900,
    originalPrice: 10200, // 4,200 + 3,800 + 2,200
    image: '/images/gift-executive-set.jpg',
    packaging: 'Linen-lined compartmentalized corporate gift box',
    availability: 'In Stock',
    shortDescription:
      'Tailored desk and boardroom essentials arranged cleanly for corporate and milestone gifting.',
    contents: [
      'Executive Cardholder (Matte Black)',
      'Executive Cufflink Set (Gunmetal)',
      'Stainless Steel Tie Clip',
    ],
    includedIds: ['wl-05', 'b-05', 'b-04'],
    idealFor: 'Corporate clients, executives, and graduations.',
  },
  {
    id: 'gs-04',
    slug: 'watch-and-sunglasses-set',
    name: 'Watch & Sunglasses Set',
    categoryName: 'Gift Sets',
    isGiftSet: true,
    price: 17900,
    originalPrice: 20100, // 12,900 + 7,200
    image: '/images/gift-watch-sunglasses.jpg',
    packaging: 'Structured linen-lined open gift tray',
    availability: 'In Stock',
    shortDescription:
      'A crisp pairing for weekend travel and sunny commutes — dark dial precision meets warm tortoiseshell.',
    contents: [
      'Black Dial Business Watch',
      'Modern Square Sunglasses (Dark Havana)',
      'Linen-Lined Presentation Box',
    ],
    includedIds: ['w-03', 'e-03'],
    idealFor: 'Groomsmen, travel enthusiasts, and milestone birthdays.',
  },
  {
    id: 'gs-05',
    slug: 'complete-gentleman-gift-box',
    name: 'Complete Gentleman Gift Box',
    categoryName: 'Gift Sets',
    isGiftSet: true,
    price: 29500,
    originalPrice: 33700, // 11,500 + 5,800 + 6,200 + 6,400 + 3,800
    image: '/images/hero-main.jpg',
    packaging: 'Flagship multi-compartment walnut-accent presentation box',
    availability: 'Limited Stock',
    shortDescription:
      'Five signature essentials composed in one flagship gift box for life’s defining occasions.',
    contents: [
      "Classic Men's Quartz Watch",
      'Genuine Leather Bi-Fold Wallet',
      'Reversible Leather Belt',
      'Classic Aviator Sunglasses',
      'Executive Cufflink Set',
    ],
    includedIds: ['w-01', 'wl-02', 'b-01', 'e-02', 'b-05'],
    idealFor: 'Weddings, nikah gifts, milestone anniversaries, and executive honors.',
  },
];

export const getGiftSetBySlug = (slug) => GIFT_SETS.find((g) => g.slug === slug);
