import { parseDate } from "./format";

// Dui bar rokto deyar majhe koto din gap lagbe. Shongothoner niyom onujayi bodlano jabe.
export const DONATION_GAP_DAYS = 120;

export function getAvailability(donor) {
  if (!donor.lastDonation) return { available: true, daysLeft: 0, percent: 100 };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const passed = Math.max(0, Math.round((today - parseDate(donor.lastDonation)) / 86_400_000));
  const daysLeft = Math.max(0, DONATION_GAP_DAYS - passed);
  return {
    available: daysLeft === 0,
    daysLeft,
    percent: Math.min(100, Math.round((passed / DONATION_GAP_DAYS) * 100)),
  };
}

export function filterDonors(donors, { group, query, onlyAvailable }) {
  const q = query.trim().toLowerCase();
  return donors
    .map((donor) => ({ donor, status: getAvailability(donor) }))
    .filter(
      ({ donor, status }) =>
        (!group || donor.bloodGroup === group) &&
        (!q || donor.name.toLowerCase().includes(q)) &&
        (!onlyAvailable || status.available),
    )
    .sort((a, b) => a.status.daysLeft - b.status.daysLeft || b.donor.donationCount - a.donor.donationCount);
}
