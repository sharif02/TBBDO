import { motion } from "motion/react";
import { bloodGroups } from "../../data/bloodGroups";
import { toBn } from "../../utils/format";

export default function GroupPicker({ value, onChange, counts, total }) {
  const options = [{ key: "", label: "সব", count: total }, ...bloodGroups.map((g) => ({ key: g, label: g, count: counts[g] ?? 0 }))];

  return (
    <div role="group" aria-label="রক্তের গ্রুপ বেছে নিন" className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
      {options.map(({ key, label, count }) => {
        const selected = value === key;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(key)}
            className={`relative isolate rounded-2xl py-3 text-center transition-colors ${
              selected ? "text-white" : "bg-white text-ink hover:text-blood"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="group-active"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-2xl bg-blood"
              />
            )}
            <span className="block font-display text-3xl leading-tight font-bold">{label}</span>
            <span className={`text-sm ${selected ? "text-white" : "text-muted"}`}>{toBn(count)} জন</span>
          </button>
        );
      })}
    </div>
  );
}
