import { motion } from "motion/react";
import { FaPhone } from "react-icons/fa6";
import Avatar from "../ui/Avatar";
import { formatDate, formatPhone, toBn } from "../../utils/format";

// Rokter bag er label er moto card: chobir pashe boro kore group.
export default function DonorCard({ donor, status }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
    >
      <div className="grid grid-cols-[1.15fr_1fr]">
        <Avatar name={donor.name} photo={donor.photo} className="aspect-square h-full w-full" />
        <div className="grid place-items-center bg-blood text-white">
          <p className="text-center">
            <span className="sr-only">রক্তের গ্রুপ </span>
            <span className="block font-display text-5xl leading-none font-extrabold">{donor.bloodGroup}</span>
          </p>
        </div>
      </div>

      <div className="flex grow flex-col p-4">
        <h3 className="text-xl">{donor.name}</h3>
        <p className="text-lg">{formatPhone(donor.phone)}</p>

        <dl className="mt-3 space-y-1 border-t border-line pt-3">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">শেষ রক্তদান</dt>
            <dd className="text-right font-medium">
              {donor.lastDonation ? formatDate(donor.lastDonation) : "এখনো দেননি"}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">মোট রক্ত দিয়েছেন</dt>
            <dd className="font-medium">{toBn(donor.donationCount)} বার</dd>
          </div>
        </dl>

        <div className="mt-auto pt-4">
          <p className={`font-semibold ${status.available ? "text-leaf" : "text-muted"}`}>
            {status.available ? "এখন রক্ত দিতে পারবেন" : `আর ${toBn(status.daysLeft)} দিন পর দিতে পারবেন`}
          </p>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-blush" aria-hidden="true">
            <div
              className={`h-full rounded-full ${status.available ? "bg-leaf" : "bg-marigold"}`}
              style={{ width: `${status.percent}%` }}
            />
          </div>
          <a
            href={`tel:${donor.phone}`}
            aria-label={`${donor.name} কে কল করুন`}
            className={`btn mt-4 w-full ${
              status.available ? "bg-blood text-white hover:bg-blood-deep" : "bg-blush text-ink hover:bg-line"
            }`}
          >
            <FaPhone className="text-sm" /> কল করুন
          </a>
        </div>
      </div>
    </motion.li>
  );
}
