import { demoDonors } from "../data/demoDonors";
import { blobToDataUrl } from "../utils/image";

/*
 * Frontend er shob donor data ei file diye ashe jay.
 * Backend ready hole .env e VITE_API_URL=/api dilei hobe, onno kothao change lagbe na.
 *
 *   GET  {API}/donors   -> [{ id | _id, name, photo, bloodGroup, phone, lastDonation, donationCount }]
 *   POST {API}/donors   -> multipart/form-data, same field gulo (photo = file). Notun donor ferot dibe.
 *                          Error hole: { message: "..." }
 *
 * lastDonation: "YYYY-MM-DD" ba null
 */
const API = import.meta.env.VITE_API_URL;
const STORAGE_KEY = "takia-demo-donors";

export const isDemo = !API;

const normalize = (d) => ({
  id: d.id ?? d._id,
  name: d.name,
  photo: d.photo || null,
  bloodGroup: d.bloodGroup,
  phone: d.phone,
  lastDonation: d.lastDonation || null,
  donationCount: Number(d.donationCount) || 0,
});

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

async function request(path, options) {
  const res = await fetch(API + path, options).catch(() => {
    throw new Error("সার্ভারের সাথে সংযোগ হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।");
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message || "সার্ভারে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।");
  return body;
}

export async function getDonors() {
  if (isDemo) return [...readSaved(), ...demoDonors];
  return (await request("/donors")).map(normalize);
}

export async function createDonor({ photo, ...fields }) {
  if (isDemo) {
    const saved = readSaved();
    if (saved.some((d) => d.phone === fields.phone)) {
      throw new Error("এই মোবাইল নম্বর দিয়ে আগেই নাম দেওয়া হয়েছে।");
    }
    const donor = normalize({ ...fields, id: `local-${Date.now()}`, photo: photo && (await blobToDataUrl(photo)) });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([donor, ...saved]));
    } catch {
      throw new Error("ব্রাউজারে তথ্য রাখা যায়নি। ছবি ছাড়া আবার চেষ্টা করুন।");
    }
    return donor;
  }

  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value ?? ""));
  if (photo) form.append("photo", photo, "photo.jpg");
  return normalize(await request("/donors", { method: "POST", body: form }));
}
