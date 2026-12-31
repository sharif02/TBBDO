import { Link } from "react-router";
import { FaPhone } from "react-icons/fa6";
import Drop from "../ui/Drop";
import { site } from "../../data/site";
import { formatPhone } from "../../utils/format";

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-marigold">
      <Drop className="pointer-events-none absolute -right-16 -bottom-24 size-96 text-blood max-md:hidden lg:right-10 lg:size-[30rem]" />
      <div className="shell relative py-16 lg:py-24">
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">রক্ত লাগলে বা দিতে চাইলে জানান</h2>
          <p className="mt-3 text-lg">তালিকায় ডোনার না পেলে আমাদের কল করুন, আমরা খুঁজতে সাহায্য করব।</p>
          <a
            href={`tel:${site.phone}`}
            className="mt-6 inline-flex items-center gap-4 rounded-xl font-display text-3xl font-bold hover:text-blood-deep sm:text-5xl"
          >
            <FaPhone className="text-[0.7em]" aria-hidden="true" /> {formatPhone(site.phone)}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn bg-blood text-lg text-white hover:bg-blood-deep">
              ডোনার হিসেবে নাম দিন
            </Link>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn border-2 border-ink/70 text-lg hover:bg-ink hover:text-white"
            >
              ফেসবুকে লিখুন
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
