/**
 * Formatting helpers for VELMONT storefront
 */

export function formatPKR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return 'PKR 0';
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function calculateDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function buildWhatsAppUrl(customMessage) {
  const number = '923217773256';
  const defaultMsg =
    "Hello, I would like to know more about your men's accessories collection.";
  const message = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${number}?text=${message}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
