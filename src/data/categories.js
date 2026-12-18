/**
 * Primary product collections and material themes for VELMONT.
 * Note: Individual product materials are defined on each product entry.
 */

export const CATEGORIES = [
  {
    id: 'watches-organizers',
    slug: 'watches-organizers',
    name: 'Watches & Organizers',
    shortName: 'Watches',
    description:
      'Refined quartz and digital timepieces paired with structured storage boxes for daily discipline.',
    image: '/images/prod-watch-quartz.jpg',
    heroImage: '/images/prod-watch-quartz.jpg',
    route: '/collections/watches-organizers',
  },
  {
    id: 'wallets-cardholders',
    slug: 'wallets-cardholders',
    name: 'Wallets & Cardholders',
    shortName: 'Wallets',
    description:
      'Slim profiles, classic bi-folds, and travel folios shaped for pockets without unnecessary bulk.',
    image: '/images/prod-wallet-passport.jpg',
    heroImage: '/images/prod-wallet-passport.jpg',
    route: '/collections/wallets-cardholders',
  },
  {
    id: 'sunglasses-eyewear',
    slug: 'sunglasses-eyewear',
    name: 'Sunglasses & Eyewear',
    shortName: 'Eyewear',
    description:
      'Balanced architectural frames, classic wire silhouettes, and protective folding cases.',
    image: '/images/cat-eyewear.jpg',
    heroImage: '/images/cat-eyewear.jpg',
    route: '/collections/sunglasses-eyewear',
  },
  {
    id: 'belts-formal-accents',
    slug: 'belts-formal-accents',
    name: 'Belts & Formal Accents',
    shortName: 'Belts',
    description:
      'Tailored dress belts, brushed tie bars, and understated cufflinks built for formal composure.',
    image: '/images/cat-belts.jpg',
    heroImage: '/images/cat-belts.jpg',
    route: '/collections/belts-formal-accents',
  },
];

export const MATERIAL_THEMES = [
  {
    id: 'leather',
    name: 'Leather Finishes',
    filterValue: 'Leather',
    description:
      'Supple, richly toned finishes selected for wallets, travel folios, dress belts, and watch straps.',
    image: '/images/prod-belt-ratchet.jpg',
    note: 'Collection theme — confirm final hide grade per SKU before launch.',
  },
  {
    id: 'stainless-steel',
    name: 'Stainless Steel',
    filterValue: 'Stainless Steel',
    description:
      'Brushed and chamfered metallic surfaces bringing crisp restraint to timepieces, tie bars, and cufflinks.',
    image: '/images/prod-watch-steel.jpg',
    note: 'Collection theme — alloy specifications vary by piece.',
  },
  {
    id: 'wood-natural',
    name: 'Wood & Natural Finishes',
    filterValue: 'Wood',
    description:
      'Warm dark walnut-toned wood cabinetry crafted for bedside and dressing-table watch organizers.',
    image: '/images/mat-wood.jpg',
    note: 'Collection theme — natural grain varies by organizer.',
  },
  {
    id: 'acetate',
    name: 'Optical Acetate',
    filterValue: 'Acetate',
    description:
      'Structured eyewear frames in classic tortoiseshell, matte black, and subtle translucent finishes.',
    image: '/images/cat-eyewear.jpg',
    note: 'Collection theme — lens coating specs confirmed per SKU.',
  },
];
