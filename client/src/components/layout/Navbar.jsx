import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { FaBars, FaXmark } from "react-icons/fa6";
import Drop from "../ui/Drop";
import { navLinks, site } from "../../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, key } = useLocation();
  const active = useActiveSection(pathname);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <nav aria-label="প্রধান মেনু" className="shell flex min-h-[4.5rem] items-center justify-between gap-4">
        <Link to="/#home" className="flex items-center gap-2.5 rounded-lg">
          <Drop className="size-10 shrink-0 text-blood" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold">{site.shortName}</span>
            <span className="block text-sm text-muted">{site.tagline}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = active === link.to.slice(2);
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-lg px-3 whitespace-nowrap py-2.5 font-medium transition-colors hover:text-blood ${isActive ? "text-blood" : ""}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span layoutId="nav-line" className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-blood" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/register" className="btn hidden bg-blood text-white hover:bg-blood-deep xs:inline-flex">
            ডোনার হোন
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            className="grid size-12 place-items-center rounded-xl text-2xl hover:bg-blush xl:hidden"
          >
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-b border-line bg-white shadow-xl xl:hidden"
          >
            <ul className="shell py-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="block border-b border-line py-3 text-lg font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="py-4">
                <Link to="/register" className="btn w-full bg-blood text-white">
                  ডোনার হোন
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Screen e ekhon kon section ache seta menu te dag diye dekhay.
function useActiveSection(pathname) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach(({ to }) => {
      const section = document.getElementById(to.slice(2));
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return active;
}
