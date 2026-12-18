/**
 * Centralized brand configuration for VELMONT
 * Update contact details, shipping thresholds, and announcement messages here.
 */

export const SITE_CONFIG = {
  brandName: 'VELMONT',
  tagline: 'Refined Essentials. Timeless Character.',
  description:
    "Thoughtfully selected men's accessories and curated gift sets designed for everyday distinction across Pakistan.",
  country: 'Pakistan',
  currency: 'PKR',
  whatsappNumber: '+92 3217773256',
  whatsappRaw: '923217773256',
  email: 'concierge@velmont.pk', // Placeholder — replace with live business email
  location: 'Lahore · Islamabad · Karachi (Nationwide Delivery)',
  businessHours: 'Mon – Sat, 10:00 AM – 8:00 PM PKT',
  freeShippingThreshold: 12000,
  standardShippingFee: 350,
  announcements: [
    "Discover curated men's gift sets — thoughtfully boxed for effortless gifting.",
    'Complimentary nationwide delivery on orders over PKR 12,000.',
    'Refined everyday accessories, carefully selected for lasting utility.',
    'Save up to 15% on curated multi-piece executive gift bundles.',
  ],
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
  },
  // Promo codes for demo cart calculation (editable — clearly labeled in cart UI)
  promoCodes: {
    VELMONT10: { percent: 10, label: '10% welcome reduction (sample code)' },
    GIFT15: { percent: 15, label: '15% gift set offer (sample code)' },
  },
};

export const PAKISTAN_PROVINCES = [
  'Punjab',
  'Sindh',
  'Islamabad Capital Territory',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Gilgit-Baltistan',
  'Azad Jammu & Kashmir',
];

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Cash on Delivery (COD)',
    description: 'Pay in cash when your parcel arrives at your doorstep across Pakistan.',
    active: true,
    note: 'Preview interface — order confirmation is simulated locally until backend integration.',
  },
  {
    id: 'bank',
    label: 'Direct Bank Transfer',
    description: 'Account details will be shared by our concierge after order placement.',
    active: true,
    note: 'Manual verification flow (ready for backend integration).',
  },
  {
    id: 'jazzcash',
    label: 'JazzCash',
    description: 'Mobile wallet integration ready to activate once merchant credentials are connected.',
    active: false,
    note: 'Coming soon — payment gateway not yet connected.',
  },
  {
    id: 'easypaisa',
    label: 'Easypaisa',
    description: 'Mobile wallet integration ready to activate once merchant credentials are connected.',
    active: false,
    note: 'Coming soon — payment gateway not yet connected.',
  },
];
