import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

// "/#donors" er moto link e oi section e niye jay, ar notun page e upor theke shuru kore.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const pathChanged = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: pathChanged ? "instant" : undefined });
    } else if (pathChanged) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);

  return null;
}
