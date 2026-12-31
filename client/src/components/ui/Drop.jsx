export default function Drop({ className, shine = "#fff" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 3C24 3 8 20 8 30a16 16 0 0 0 32 0C40 20 24 3 24 3Z" fill="currentColor" />
      <path d="M15 30a9 9 0 0 0 7 9" fill="none" stroke={shine} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
