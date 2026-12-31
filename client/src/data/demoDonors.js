import { toISODate } from "../utils/format";

// NOTE: Shob namuna tothyo. 010 diye kono ashol mobile number nei, tai bhul kore karo kache call jabe na.
// Backend connect korle ei file ta ar lagbe na.
const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return toISODate(date);
};

const rows = [
  // name, group, days since last donation (null = never), total donations, photo
  ["মোঃ আরিফ হোসেন", "B+", 168, 9, 1],
  ["সুমাইয়া আক্তার", "O+", 135, 4, 3],
  ["জাহিদুল ইসলাম", "A+", 42, 12, 2],
  ["তানভীর রহমান", "O-", 201, 6, 4],
  ["ফারজানা ইয়াসমিন", "AB+", 88, 3, 5],
  ["শাহাদাত হোসেন", "B+", 21, 15, 6],
  ["আবুল কাশেম", "A-", 310, 7, 7],
  ["মেহেদী হাসান", "O+", 126, 5, 8],
  ["নাজমুল হক", "B-", 147, 2, 4],
  ["রুবিনা খাতুন", "A+", 190, 3, 5],
  ["সাইফুল ইসলাম", "AB-", 73, 8, 2],
  ["মাহমুদ আলম", "O+", null, 0, 1],
  ["ইয়াসিন আরাফাত", "B+", 255, 11, 8],
  ["শারমিন সুলতানা", "O+", 104, 2, 3],
  ["কামরুল হাসান", "A+", 133, 6, 6],
  ["নুরুল আমিন", "AB+", 420, 4, 7],
];

export const demoDonors = rows.map(([name, bloodGroup, days, donationCount, photo], i) => ({
  id: `demo-${i + 1}`,
  name,
  bloodGroup,
  phone: `010000000${String(i + 1).padStart(2, "0")}`,
  lastDonation: days === null ? null : daysAgo(days),
  donationCount,
  photo: `/demo/p${photo}.svg`,
}));
