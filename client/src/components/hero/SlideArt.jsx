// Slider er aka chobi. Protita alada SVG, kono baire'r chobi lagena.
export default function SlideArt({ name }) {
  const Art = { bag: BagArt, bazar: BazarArt, calendar: CalendarArt }[name];
  return <Art />;
}

const svgProps = { "aria-hidden": true, className: "h-full w-full" };

function BagArt() {
  return (
    <svg viewBox="0 0 520 520" {...svgProps}>
      <defs>
        <clipPath id="bag-shape">
          <path d="M130 92q0-26 26-26h148q26 0 26 26v196q0 62-62 66h-76q-62-4-62-66Z" />
        </clipPath>
        <linearGradient id="bag-blood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a0a1e" />
          <stop offset="1" stopColor="#5c0614" />
        </linearGradient>
      </defs>
      <circle cx="270" cy="262" r="238" fill="#d9293f" />
      <path d="M60 22h330" stroke="#3d0711" strokeWidth="12" strokeLinecap="round" />
      <g className="art-hang">
        <path d="M230 22v18a14 14 0 1 0 14 14" fill="none" stroke="#3d0711" strokeWidth="8" strokeLinecap="round" />
        <g clipPath="url(#bag-shape)">
          <rect x="120" y="60" width="220" height="300" fill="#ffe1dc" />
          <g className="art-wave">
            <path
              d="M100 150q50-24 100 0t100 0 100 0 100 0 100 0v230H100Z"
              fill="#a90f26"
              opacity=".55"
              transform="translate(0 -10)"
            />
            <path d="M100 150q50 22 100 0t100 0 100 0 100 0 100 0v230H100Z" fill="url(#bag-blood)" />
          </g>
          <path d="M290 60h50v300h-50Z" fill="#3d0711" opacity=".16" />
          <path d="M146 96v170" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".55" />
        </g>
        <path
          d="M130 92q0-26 26-26h148q26 0 26 26v196q0 62-62 66h-76q-62-4-62-66Z"
          fill="none"
          stroke="#fff"
          strokeWidth="7"
        />
        <circle cx="230" cy="80" r="9" fill="#d9293f" />
        <rect x="166" y="176" width="128" height="118" rx="10" fill="#fff" />
        <text x="230" y="240" textAnchor="middle" fontSize="62" fontWeight="800" fill="#c4112b">
          O+
        </text>
        <path d="M182 260h96M182 276h62" stroke="#e5c3be" strokeWidth="7" strokeLinecap="round" />
        <rect x="216" y="352" width="28" height="26" rx="5" fill="#fff" />
      </g>
      <path d="M230 376c0 92 34 116 88 98 40-14 32-60 62-68" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
      <path
        d="M230 376c0 92 34 116 88 98 40-14 32-60 62-68"
        fill="none"
        stroke="#8a0a1e"
        strokeWidth="8"
        strokeDasharray="22 14"
        strokeLinecap="round"
        className="art-flow"
      />
      <g className="art-beat">
        <path d="M400 454c-66-44-80-76-72-104 10-32 54-34 72-2 18-32 62-30 72 2 8 28-6 60-72 104Z" fill="#ffb627" />
        <path d="M400 454c66-44 80-76 72-104-5-17-20-25-36-24 22 34 6 84-36 128Z" fill="#e8921a" />
        <path d="M346 366c0-14 8-22 18-24" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Palm({ x, y, scale = 1, color }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="art-sway">
        <path d="M-6 0c4-60 2-110 14-170l10 2C10-110 8-60 10 0Z" fill={color} />
        <g fill={color} transform="translate(13 -170)">
          <path d="M0 0c-24-26-58-24-78 6 28-12 52-12 78-6Z" />
          <path d="M0 0c-34-6-60 18-62 50 16-26 36-40 62-50Z" />
          <path d="M0 0c-14-32-42-44-66-36 28 6 46 16 66 36Z" />
          <path d="M0 0c24-26 58-24 78 6-28-12-52-12-78-6Z" />
          <path d="M0 0c34-6 60 18 62 50-16-26-36-40-62-50Z" />
          <path d="M0 0c14-32 42-44 66-36-28 6-46 16-66 36Z" />
        </g>
      </g>
    </g>
  );
}

function Shop({ x, width, wall, awning, roof }) {
  const stripes = Math.round(width / 20);
  const step = width / stripes;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M-10 288L14 244h${width - 28}l24 44Z`} fill={roof} />
      <path d={`M${width * 0.62} 244h${width * 0.38 - 14}l24 44h${-width * 0.34}Z`} fill="#000" opacity=".16" />
      <rect y="288" width={width} height="104" fill={wall} />
      <rect x="12" y="318" width={width - 24} height="74" fill="#2a0a10" />
      <rect x="12" y="318" width={width - 24} height="74" fill="#ffb627" opacity=".34" />
      <path d={`M20 346h${width - 40}`} stroke="#6b2a16" strokeWidth="5" />
      {Array.from({ length: Math.floor((width - 40) / 18) }, (_, i) => (
        <circle key={i} cx={30 + i * 18} cy="338" r="6" fill={i % 2 ? "#c4112b" : "#ffe9e5"} />
      ))}
      <rect x="6" y="368" width={width - 12} height="26" fill="#8d4a26" />
      {Array.from({ length: stripes }, (_, i) => (
        <path
          key={i}
          d={`M${i * step} 290h${step}v20a${step / 2} ${step / 2} 0 0 1 ${-step} 0Z`}
          fill={i % 2 ? "#fff" : awning}
        />
      ))}
    </g>
  );
}

function Person({ x, y = 440, shirt, lower, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="4" cy="2" rx="26" ry="5" fill="#000" opacity=".2" />
      <path d="M-14-46h28l4 46h-36Z" fill={lower} />
      <path d="M-17-92q17-12 34 0l3 50h-40Z" fill={shirt} />
      <path d="M5-97q8 1 12 5l3 50H8Z" fill="#000" opacity=".15" />
      <circle cy="-110" r="14" fill="#a86f49" />
      <path d="M-14-110a14 14 0 0 1 28-2q-14-8-28 2Z" fill="#1b1416" />
    </g>
  );
}

function BazarArt() {
  return (
    <svg viewBox="0 0 520 520" {...svgProps}>
      <defs>
        <clipPath id="bazar-frame">
          <circle cx="260" cy="260" r="250" />
        </clipPath>
        <linearGradient id="bazar-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9293f" />
          <stop offset=".65" stopColor="#ffb627" />
        </linearGradient>
      </defs>
      <g clipPath="url(#bazar-frame)">
        <rect width="520" height="520" fill="url(#bazar-sky)" />
        <circle cx="330" cy="190" r="74" fill="#fff0c2" />
        <path d="M0 262q60-44 120-18t130-10 130 6 140-14v120H0Z" fill="#d4552c" opacity=".75" />
        <path d="M0 292q80-34 150-10t140-12 230 2v100H0Z" fill="#a43324" />
        <Palm x={92} y={330} scale={1.15} color="#5c1220" />
        <Palm x={440} y={330} scale={0.95} color="#5c1220" />
        <Shop x={28} width={140} wall="#f0c48a" awning="#17734a" roof="#7a3a2c" />
        <Shop x={186} width={170} wall="#ffe1b8" awning="#c4112b" roof="#93402e" />
        <Shop x={376} width={140} wall="#eeb87c" awning="#1f5f8b" roof="#7a3a2c" />
        <rect x="196" y="196" width="150" height="46" rx="5" fill="#fff" />
        <path d="M206 242v12M336 242v12" stroke="#5c1220" strokeWidth="5" />
        <text x="271" y="226" textAnchor="middle" fontSize="22" fontWeight="700" fill="#c4112b">
          তাকিয়া বাজার
        </text>
        <path d="M0 392h520v128H0Z" fill="#e39a55" />
        <path d="M0 392h520v14H0Z" fill="#7a3a2c" opacity=".5" />
        <path d="M150 520q60-70 90-112h70q40 50 120 112Z" fill="#f3bd7a" />
        <Person x={150} y={452} shirt="#fff" lower="#1f5f8b" />
        <Person x={262} y={474} shirt="#c4112b" lower="#3d0711" scale={1.15} />
        <Person x={310} y={474} shirt="#17734a" lower="#e9d7c4" scale={1.15} />
        <Person x={410} y={450} shirt="#ffe9e5" lower="#7a3a2c" />
        <path d="M286 372c-15-10-18-17-16-24 2-7 12-8 16 0 4-8 14-7 16 0 2 7-1 14-16 24Z" fill="#fff" className="art-beat" />
      </g>
    </svg>
  );
}

function CalendarArt() {
  const cells = Array.from({ length: 28 }, (_, i) => ({ x: 128 + (i % 7) * 42, y: 232 + Math.floor(i / 7) * 48, i }));
  const drop = "M0-16C0-16-12-3-12 5a12 12 0 0 0 24 0C12-3 0-16 0-16Z";
  return (
    <svg viewBox="0 0 520 520" {...svgProps}>
      <circle cx="260" cy="260" r="240" fill="#ffcb5e" />
      <g transform="rotate(-4 260 260)">
        <path d="M100 116h340v340q0 18-18 18H118q-18 0-18-18Z" fill="#d98a0c" transform="translate(16 18)" />
        <rect x="84" y="92" width="340" height="364" rx="18" fill="#fff" />
        <path d="M84 188v-78q0-18 18-18h304q18 0 18 18v78Z" fill="#c4112b" />
        <path d="M340 92h66q18 0 18 18v78h-52Z" fill="#960b20" />
        <text x="254" y="160" textAnchor="middle" fontSize="50" fontWeight="700" fill="#fff" style={{ fontFamily: "var(--font-display)" }}>
          ১২০ দিন
        </text>
        {[150, 358].map((x) => (
          <g key={x}>
            <circle cx={x} cy="112" r="10" fill="#3d0711" />
            <path d={`M${x} 112V66`} stroke="#3d0711" strokeWidth="11" strokeLinecap="round" />
          </g>
        ))}
        {cells.map(({ x, y, i }) =>
          i === 2 || i === 25 ? (
            <g key={i} transform={`translate(${x} ${y}) scale(${i === 25 ? 1.7 : 1.35})`}>
              <g className={i === 25 ? "art-beat" : undefined}>
                <path d={drop} fill="#c4112b" />
                <path d="M-6 6a7 7 0 0 0 5 6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </g>
          ) : (
            <circle key={i} cx={x} cy={y} r="9" fill={i > 2 && i < 25 ? "#f6b8ae" : "#f1e4e1"} />
          ),
        )}
      </g>
      <g transform="translate(424 408)">
        <circle r="62" fill="#17734a" />
        <path d="M0-62a62 62 0 0 1 0 124 78 78 0 0 0 0-124Z" fill="#0e5535" />
        <path d="M-26 2l18 19 34-40" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
