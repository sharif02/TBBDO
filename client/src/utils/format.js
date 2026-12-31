const bnDigits = "০১২৩৪৫৬৭৮৯";

export const toBn = (value) => String(value).replace(/\d/g, (d) => bnDigits[d]);
export const toEn = (value) => String(value).replace(/[০-৯]/g, (d) => bnDigits.indexOf(d));

export function toISODate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// "2026-05-01" ke local date banay (new Date("...") UTC dhore, tai din bodle jete pare).
export function parseDate(iso) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
}

export const formatDate = (iso) =>
  new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric" }).format(parseDate(iso));

export const formatPhone = (phone) => toBn(phone.replace(/^(\d{5})(\d{6})$/, "$1-$2"));

// +880, space, dash ar bangla shongkha shob thik kore 01XXXXXXXXX banay.
export const cleanPhone = (value) =>
  toEn(value)
    .replace(/[^\d]/g, "")
    .replace(/^(?:00)?880?(?=1)/, "0");
