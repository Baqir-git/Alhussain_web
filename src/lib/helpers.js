// Small formatting/utility functions reused across components.

export function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return price;

  if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(2)} Lakh`;
  return num.toLocaleString();
}

export function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Strips everything except digits so phone numbers with spaces/dashes
// still produce valid wa.me / tel: links.
export function sanitizePhone(phone) {
  return (phone || "").replace(/\D/g, "");
}

export function truncate(text, length = 150) {
  if (!text) return "";
  return text.length > length ? `${text.slice(0, length).trim()}…` : text;
}

export function slugify(text) {
  return (text || "")
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}
