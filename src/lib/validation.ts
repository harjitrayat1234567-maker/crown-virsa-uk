export function isValidUkPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s()-]/g, "");
  if (/^(\+44\d{9,10}|0\d{9,10})$/.test(cleaned)) {
    // Reject obvious repeating dummy numbers like 0000000000
    const digits = cleaned.replace(/^\+44|^0/, "");
    return !/^(\d)\1+$/.test(digits);
  }
  // Support international format +<countryCode><8-12 digits>
  if (/^\+[1-9]\d{8,14}$/.test(cleaned)) {
    const digits = cleaned.slice(3);
    return !/^(\d)\1+$/.test(digits);
  }
  return false;
}

export function isValidUkPostcode(postcode: string): boolean {
  const trimmed = postcode.trim().toUpperCase();
  return /^([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}|GIR\s*0AA)$/.test(trimmed);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function formatGbp(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUkDate(isoOrDate: string): string {
  if (!isoOrDate) return "";
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function generateEnquiryReference(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CV-${year}-${rand}`;
}

// Simple in-memory rate limiter per IP (sliding window)
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 10 * 60 * 1000
): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}
