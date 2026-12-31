import { Link } from "react-router";
import { FaEnvelope, FaFacebookF, FaLocationDot, FaPhone } from "react-icons/fa6";
import Drop from "../ui/Drop";
import { navLinks, site } from "../../data/site";
import { bloodGroups } from "../../data/bloodGroups";
import { formatPhone, toBn } from "../../utils/format";

export default function Footer() {
  return (
    <footer className="bg-maroon text-white">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <Drop className="size-11 text-blood" />
            <p className="font-display text-2xl leading-tight font-bold">{site.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-white/80">
            স্বেচ্ছায় রক্তদাতা আর রোগীর পরিবারের মধ্যে যোগাযোগ সহজ করাই আমাদের কাজ।
          </p>
        </div>

        <nav aria-label="ফুটার মেনু">
          <h2 className="text-xl">মেনু</h2>
          <ul className="mt-2">
            {navLinks.slice(1).map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-block py-1.5 text-white/85 hover:text-marigold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xl">রক্তের গ্রুপ</h2>
          <ul className="mt-3 grid max-w-48 grid-cols-2 gap-2">
            {bloodGroups.map((group) => (
              <li key={group}>
                <Link
                  to={{ pathname: "/", search: `?group=${encodeURIComponent(group)}`, hash: "#donors" }}
                  aria-label={`${group} গ্রুপের ডোনার`}
                  className="grid min-h-11 place-items-center rounded-lg bg-white/10 font-semibold hover:bg-blood"
                >
                  {group}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl">যোগাযোগ</h2>
          <ul className="mt-2 text-white/85 [&_svg]:shrink-0 [&_svg]:text-marigold">
            <li>
              <a href={`tel:${site.phone}`} className="flex items-center gap-3 py-2 hover:text-marigold">
                <FaPhone /> {formatPhone(site.phone)}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-2 hover:text-marigold">
                <FaEnvelope /> {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3 py-2">
              <FaLocationDot /> {site.address}
            </li>
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 py-2 hover:text-marigold"
              >
                <FaFacebookF /> ফেসবুক পেজ
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/15 py-5 text-center text-sm text-white/75">
        © {toBn(new Date().getFullYear())} {site.name}
      </p>
    </footer>
  );
}
