export default function SectionHeading({ title, text, className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-3 text-lg opacity-85">{text}</p>}
    </div>
  );
}
