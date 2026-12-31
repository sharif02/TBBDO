import { useState } from "react";
import { motion } from "motion/react";
import { FaCheck } from "react-icons/fa6";
import SectionHeading from "../ui/SectionHeading";
import { bloodGroups, canGive } from "../../data/bloodGroups";
import { DONATION_GAP_DAYS } from "../../utils/donor";
import { toBn } from "../../utils/format";

const rules = [
  "বয়স ১৮ থেকে ৬০ বছর",
  "ওজন অন্তত ৫০ কেজি",
  `আগেরবার রক্ত দেওয়ার পর ${toBn(DONATION_GAP_DAYS)} দিন পার হয়েছে`,
  "এখন জ্বর, সংক্রমণ বা বড় কোনো অসুখ নেই",
  "রক্ত দেওয়ার আগে খেয়েছেন ও যথেষ্ট পানি পান করেছেন",
];

export default function RulesSection() {
  const [group, setGroup] = useState("O+");

  return (
    <section id="rules" className="bg-maroon py-16 text-white lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="রক্ত দেওয়ার আগে মিলিয়ে নিন" />
          <ul className="mt-7 divide-y divide-white/20">
            {rules.map((rule) => (
              <li key={rule} className="flex items-center gap-4 py-3.5 text-lg">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-marigold text-sm text-ink">
                  <FaCheck aria-hidden="true" />
                </span>
                {rule}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-white/80">এগুলো সাধারণ নিয়ম। রক্ত দেওয়া যাবে কি না, শেষ সিদ্ধান্ত চিকিৎসকের।</p>
        </div>

        <div className="rounded-3xl bg-white p-6 text-ink sm:p-9">
          <h3 className="text-2xl sm:text-3xl">কে কাকে রক্ত দিতে পারেন</h3>
          <p className="mt-1 text-muted">আপনার গ্রুপ বেছে নিন</p>
          <div role="group" aria-label="আপনার গ্রুপ" className="mt-4 grid grid-cols-4 gap-2">
            {bloodGroups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={g === group}
                onClick={() => setGroup(g)}
                className={`min-h-12 rounded-xl text-lg font-bold transition-colors ${
                  g === group ? "bg-blood text-white" : "bg-blush hover:bg-line"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-7 space-y-6">
            <GroupRow title={`${group} যাঁদের দিতে পারেন`} groups={bloodGroups.filter((g) => canGive(group, g))} />
            <GroupRow title={`${group} যাঁদের থেকে নিতে পারেন`} groups={bloodGroups.filter((g) => canGive(g, group))} />
          </div>
          <p className="mt-6 text-sm text-muted">লোহিত রক্তকণিকার হিসাবে। রক্ত দেওয়ার আগে হাসপাতালে ক্রস-ম্যাচ করতে হবে।</p>
        </div>
      </div>
    </section>
  );
}

function GroupRow({ title, groups }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-2 grid grid-cols-4 gap-2 xs:grid-cols-8">
        {groups.map((g) => (
          <motion.li
            key={g}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className="grid min-h-11 place-items-center rounded-lg bg-marigold font-bold"
          >
            {g}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
