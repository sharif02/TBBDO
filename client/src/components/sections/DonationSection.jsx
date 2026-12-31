import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaCheck, FaCopy, FaPhone, FaTriangleExclamation } from "react-icons/fa6";
import SectionHeading from "../ui/SectionHeading";
import { donation } from "../../data/donation";
import { site } from "../../data/site";
import { formatPhone, toBn } from "../../utils/format";

export default function DonationSection() {
  const [activeId, setActiveId] = useState(donation.methods[0].id);
  const method = donation.methods.find((m) => m.id === activeId);

  return (
    <section id="donate" className="bg-blush py-16 lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading title={donation.title} text={donation.text} />
          <div className="mt-8 border-t border-blood/25 pt-6">
            <h3 className="text-2xl">টাকা পাঠিয়ে আমাদের জানান</h3>
            <p className="mt-1.5 max-w-md text-muted">
              ট্রানজেকশন আইডি জানালে আমরা মিলিয়ে নিয়ে আপনাকে নিশ্চিত করব।
            </p>
            <a href={`tel:${site.phone}`} className="btn mt-4 border-2 border-ink/60 hover:bg-ink hover:text-white">
              <FaPhone className="text-sm" aria-hidden="true" /> {formatPhone(site.phone)}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white">
          <div role="group" aria-label="টাকা পাঠানোর মাধ্যম" className="flex gap-2 p-3">
            {donation.methods.map((m) => {
              const selected = m.id === activeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(m.id)}
                  className={`relative isolate min-h-14 flex-1 rounded-2xl font-display text-xl font-bold transition-colors sm:text-2xl ${
                    selected ? "text-white" : "hover:bg-blush"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="method-active"
                      className="absolute inset-0 -z-10 rounded-2xl"
                      initial={false}
                      animate={{ backgroundColor: m.color }}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {m.name}
                </button>
              );
            })}
          </div>

          <motion.div
            key={method.id}
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-5 pt-3 sm:p-8 sm:pt-4 lg:min-h-[24rem]"
          >
            <NumberBox method={method} />

            {donation.isSample && (
              <p className="mt-3 flex items-center gap-2.5 rounded-xl bg-marigold px-4 py-2.5 font-medium">
                <FaTriangleExclamation className="shrink-0" aria-hidden="true" />
                এটি নমুনা নম্বর, এখানে টাকা পাঠাবেন না।
              </p>
            )}

            {method.steps && (
              <ol className="mt-5 divide-y divide-line">
                {method.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-4 py-3 text-lg">
                    <span className="font-display text-3xl leading-none font-bold" style={{ color: method.color }}>
                      {toBn(i + 1)}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            )}

            {method.details && (
              <dl className="mt-5 divide-y divide-line">
                {method.details.map(({ label, value }) => (
                  <div key={label} className="flex flex-wrap justify-between gap-x-6 py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium">{toBn(value)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function NumberBox({ method }) {
  const [copyState, setCopyState] = useState("idle"); // idle | copied | failed

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = setTimeout(() => setCopyState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(method.number);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <div className="rounded-2xl p-5 text-white sm:p-6" style={{ backgroundColor: method.color }}>
      <p>
        {method.name} {method.type}
      </p>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="font-display text-3xl font-bold select-all sm:text-4xl">{formatPhone(method.number)}</p>
        <button type="button" onClick={copy} className="btn bg-white text-ink hover:bg-blush">
          {copyState === "copied" ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
          {copyState === "copied" ? "কপি হয়েছে" : "নম্বর কপি করুন"}
        </button>
      </div>
      <p role="status" className={copyState === "failed" ? "mt-2" : "sr-only"}>
        {copyState === "failed" && "কপি করা যায়নি। নম্বরটি চেপে ধরে কপি করুন।"}
        {copyState === "copied" && "নম্বর কপি হয়েছে"}
      </p>
    </div>
  );
}
