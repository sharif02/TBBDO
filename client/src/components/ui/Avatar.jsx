import { useState } from "react";
import { asset } from "../../utils/asset";

// Chobi na thakle ba load na hole namer prothom okkhor dekhay.
export default function Avatar({ name, photo, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (photo && !failed) {
    return (
      <img
        src={asset(photo)}
        alt={`${name} এর ছবি`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    );
  }
  const initial = [...new Intl.Segmenter("bn").segment(name.replace(/^(মোঃ|মো\.|মোছাঃ)\s*/, ""))][0]?.segment;
  return (
    <span
      aria-hidden="true"
      className={`grid place-items-center bg-blush font-display text-5xl font-bold text-blood ${className}`}
    >
      {initial}
    </span>
  );
}
