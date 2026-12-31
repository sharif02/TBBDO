import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { AnimatePresence } from "motion/react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import SectionHeading from "../ui/SectionHeading";
import GroupPicker from "./GroupPicker";
import DonorCard from "./DonorCard";
import { useDonors } from "../../context/DonorsContext";
import { bloodGroups } from "../../data/bloodGroups";
import { isDemo } from "../../services/donorApi";
import { filterDonors } from "../../utils/donor";
import { toBn } from "../../utils/format";

const PAGE_SIZE = 8;

export default function DonorSection() {
  const { donors, status, reload } = useDonors();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Group ta URL e thake (?group=B%2B), tai link share kora jay.
  const param = params.get("group");
  const group = bloodGroups.includes(param) ? param : "";

  const counts = useMemo(() => {
    const result = {};
    donors.forEach((d) => (result[d.bloodGroup] = (result[d.bloodGroup] ?? 0) + 1));
    return result;
  }, [donors]);

  const results = useMemo(
    () => filterDonors(donors, { group, query, onlyAvailable }),
    [donors, group, query, onlyAvailable],
  );

  const pickGroup = (next) => {
    setLimit(PAGE_SIZE);
    setParams(next ? { group: next } : {}, { replace: true, preventScrollReset: true });
  };

  const clearFilters = () => {
    setQuery("");
    setOnlyAvailable(false);
    pickGroup("");
  };

  return (
    <section id="donors" className="bg-blush py-16 lg:py-24">
      <div className="shell">
        <SectionHeading
          title="কোন গ্রুপের রক্ত লাগবে?"
          text="গ্রুপে চাপ দিন। যাঁরা এখনই রক্ত দিতে পারবেন, তাঁদের নাম আগে দেখাবে।"
        />

        <div className="mt-8">
          <GroupPicker value={group} onChange={pickGroup} counts={counts} total={donors.length} />
        </div>

        <div className="mt-5 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
          <div className="relative sm:w-80">
            <FaMagnifyingGlass className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              id="donor-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="ডোনারের নাম দিয়ে খুঁজুন"
              aria-label="ডোনারের নাম দিয়ে খুঁজুন"
              className="field pl-11"
            />
          </div>
          <label className="flex min-h-11 items-center gap-2.5 font-medium">
            <input
              id="only-available"
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => {
                setOnlyAvailable(e.target.checked);
                setLimit(PAGE_SIZE);
              }}
              className="size-5 accent-blood"
            />
            শুধু যাঁরা এখন দিতে পারবেন
          </label>
          <p aria-live="polite" className="font-medium sm:ml-auto">
            {status === "ready" && `${toBn(results.length)} জন ডোনার`}
          </p>
        </div>

        {isDemo && (
          <p className="mt-3 text-sm text-muted">এখানকার নাম, ছবি ও নম্বর নমুনা হিসেবে দেওয়া।</p>
        )}

        {status === "loading" && <Skeleton />}

        {status === "error" && (
          <Notice title="ডোনারদের তালিকা আনা যায়নি" text="ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।">
            <button type="button" onClick={reload} className="btn bg-blood text-white hover:bg-blood-deep">
              আবার চেষ্টা করুন
            </button>
          </Notice>
        )}

        {status === "ready" && results.length > 0 && (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.slice(0, limit).map(({ donor, status: availability }) => (
                <DonorCard key={donor.id} donor={donor} status={availability} />
              ))}
            </AnimatePresence>
          </ul>
        )}

        {status === "ready" && results.length === 0 && (
          <Notice title="এই খোঁজে কোনো ডোনার পাওয়া যায়নি" text="অন্য গ্রুপ বা নাম দিয়ে দেখুন, অথবা আমাদের সাথে যোগাযোগ করুন।">
            <button type="button" onClick={clearFilters} className="btn bg-blood text-white hover:bg-blood-deep">
              সব ডোনার দেখুন
            </button>
            <Link to="/#contact" className="btn border-2 border-ink/60 hover:bg-ink hover:text-white">
              যোগাযোগ করুন
            </Link>
          </Notice>
        )}

        {status === "ready" && results.length > limit && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE_SIZE)}
              className="btn border-2 border-blood text-blood hover:bg-blood hover:text-white"
            >
              আরও {toBn(Math.min(PAGE_SIZE, results.length - limit))} জন দেখুন
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Notice({ title, text, children }) {
  return (
    <div className="mt-6 rounded-2xl bg-white px-6 py-12 text-center">
      <h3 className="text-2xl">{title}</h3>
      <p className="mt-1 text-muted">{text}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

function Skeleton() {
  return (
    <div role="status" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <span className="sr-only">ডোনারদের তালিকা আসছে</span>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-[26rem] rounded-2xl bg-white motion-safe:animate-pulse" />
      ))}
    </div>
  );
}
