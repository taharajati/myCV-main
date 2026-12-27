// The illustrations. Flat shapes, light from the top left, colours from the site palette.

const STAR = 'M0-10 2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z';

export function Cards({ label }) {
  return (
    <svg className="art cards" viewBox="0 48 620 408" role="img" aria-label={label}>
      <g className="card card-a">
        <g transform="translate(176 262) rotate(-15)">
          <rect x="-104" y="-150" width="222" height="318" rx="16" fill="#17180f" opacity=".16" />
          <rect x="-111" y="-159" width="222" height="318" rx="16" fill="#fff" />
          <path d="M0-74C34-34 74-12 74 26c0 24-18 38-37 38-13 0-23-6-30-15 2 21 8 32 20 41h-54c12-9 18-20 20-41-7 9-17 15-30 15-19 0-37-14-37-38C-74-12-34-34 0-74z" fill="#17180f" />
          <g fill="#17180f">
            <path id="a1" d="M-97-108-84-146h7l13 38h-9l-2.600-8h-13l-2.600 8zm11-15h8l-4-13z" />
            <path d="M-80-101c5 6 11 9 11 15 0 3-3 5-5 5-2 0-4-1-4-2 0 3 1 4 3 5h-10c2-1 3-2 3-5 0 1-2 2-4 2-2 0-5-2-5-5 0-6 6-9 11-15z" />
          </g>
          <g transform="rotate(180)" fill="#17180f">
            <path d="M-97-108-84-146h7l13 38h-9l-2.600-8h-13l-2.600 8zm11-15h8l-4-13z" />
            <path d="M-80-101c5 6 11 9 11 15 0 3-3 5-5 5-2 0-4-1-4-2 0 3 1 4 3 5h-10c2-1 3-2 3-5 0 1-2 2-4 2-2 0-5-2-5-5 0-6 6-9 11-15z" />
          </g>
        </g>
      </g>
      <g className="card card-c">
        <g transform="translate(446 262) rotate(15)">
          <rect x="-104" y="-150" width="222" height="318" rx="16" fill="#17180f" opacity=".16" />
          <rect x="-111" y="-159" width="222" height="318" rx="16" fill="#17180f" />
          <rect x="-97" y="-145" width="194" height="290" rx="6" fill="none" stroke="#c4ddf5" strokeWidth="2" />
          <path d="M22-78a58 58 0 1 0 34 96 46 46 0 1 1-34-96z" fill="#f4f1e4" />
          <g fill="#c4ddf5">
            <path d={STAR} transform="translate(46 -42) scale(1.700)" />
            <path d={STAR} transform="translate(-58 -104) scale(1)" />
            <path d={STAR} transform="translate(66 -106) scale(.8)" />
            <path d={STAR} transform="translate(12 -14) scale(.7)" />
          </g>
          <path d="M-97 92 -52 58-20 82 28 42 97 90V139a6 6 0 0 1-6 6H-91a6 6 0 0 1-6-6z" fill="#575d37" />
          <path d="M-97 118-40 92 6 120 58 88 97 112V139a6 6 0 0 1-6 6H-91a6 6 0 0 1-6-6z" fill="#8b8f63" />
        </g>
      </g>
      <g className="card card-b">
        <g transform="translate(311 240)">
          <rect x="-112" y="-164" width="238" height="342" rx="16" fill="#17180f" opacity=".18" />
          <rect x="-119" y="-173" width="238" height="342" rx="16" fill="#f4f1e4" />
          <path d="M-119-157a16 16 0 0 1 16-16h206a16 16 0 0 1 16 16v68h-238z" fill="#575d37" />
          <circle cx="-74" cy="-131" r="23" fill="#c4ddf5" />
          <path d="M-86-131 -61-141-67-119-74-125z" fill="#17180f" />
          <rect x="-38" y="-146" width="108" height="11" rx="2" fill="#f4f1e4" />
          <rect x="-38" y="-126" width="66" height="8" rx="2" fill="#f4f1e4" opacity=".6" />
          <g fill="#17180f">
            <rect x="-95" y="12" width="20" height="56" rx="2" /><rect x="-67" y="-14" width="20" height="82" rx="2" />
            <rect x="-39" y="-2" width="20" height="70" rx="2" /><rect x="-11" y="-34" width="20" height="102" rx="2" />
            <rect x="17" y="-20" width="20" height="88" rx="2" /><rect x="45" y="-48" width="20" height="116" rx="2" />
          </g>
          <rect x="73" y="-66" width="20" height="134" rx="2" fill="#7fb0dc" />
          <path d="M-95 78H93" stroke="#17180f" strokeWidth="2" />
          <rect x="-95" y="98" width="188" height="9" rx="2" fill="#17180f" opacity=".22" />
          <rect x="-95" y="118" width="142" height="9" rx="2" fill="#17180f" opacity=".22" />
          <rect x="-95" y="138" width="84" height="9" rx="2" fill="#17180f" opacity=".22" />
        </g>
      </g>
    </svg>
  );
}

// Real intervals from the app: 1, 3 and 7 days, then a growing gap.
export function Ladder({ t, rtl }) {
  const W = 700;
  const day = (d) => 40 + d * 36;
  const stops = [0, 1, 4, 11].map(day);
  const end = 676;
  const x = (v) => (rtl ? W - v : v);
  const arc = (a, b) => {
    const r = (b - a) / 2;
    return `M${x(a)} 250A${r} ${r} 0 0 ${rtl ? 0 : 1} ${x(b)} 250`;
  };
  return (
    <svg className="art ladder" viewBox="0 0 700 320" role="img" aria-label={t.art}>
      <path d={`M${x(40)} 250H${x(end)}`} stroke="currentColor" strokeWidth="2" opacity=".45" />
      {stops.slice(1).map((v, i) => (
        <path key={v} className={`hop hop-${i}`} d={arc(stops[i], v)} fill="none" stroke="currentColor" strokeWidth="4" />
      ))}
      <path d={`M${x(436)} 250C${x(470)} 130 ${x(560)} 84 ${x(end)} 84`} fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
      {stops.map((v, i) => (
        <circle key={v} cx={x(v)} cy="250" r={i === 3 ? 15 : 8} fill={i === 3 ? '#c4ddf5' : '#f4f1e4'} />
      ))}
      <g fill="currentColor" fontSize="25" textAnchor="middle" direction={rtl ? 'rtl' : 'ltr'}>
        <text x={x(38)} y="222">{t.gaps[0]}</text>
        <text x={x(134)} y="180">{t.gaps[1]}</text>
        <text x={x(310)} y="108">{t.gaps[2]}</text>
        <text x={x(576)} y="58">{t.gaps[3]}</text>
        <text x={x(100)} y="298">{t.today}</text>
        <text x={x(436)} y="298" fontWeight="650">{t.learned}</text>
      </g>
    </svg>
  );
}

function Stack({ x, count }) {
  const base = 262;
  return Array.from({ length: count }, (_, i) => {
    const y = base - i * 25;
    const top = i === count - 1;
    return (
      <g key={i} transform={`translate(${x + (i % 2 ? 3 : -2)} ${y})`}>
        <path d="M-62 0v21c0 11 28 20 62 20s62-9 62-20V0z" fill="#b98a22" />
        <path d="M-46 14v18M-30 18v19M-13 20v20M4 20v20M21 19v19M37 16v18M50 11v18" stroke="#8f6815" strokeWidth="3" />
        <ellipse rx="62" ry="20" fill={top ? '#f0c552' : '#dba936'} />
        {top && (
          <>
            <ellipse rx="49" ry="14.500" fill="none" stroke="#b98a22" strokeWidth="3" strokeDasharray="0 7.500" strokeLinecap="round" />
            <path d="M-26 2c4-7 14-10 26-10" fill="none" stroke="#fbe7a6" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
      </g>
    );
  });
}

export function Coins({ label }) {
  return (
    <svg className="art" viewBox="0 0 420 320" role="img" aria-label={label}>
      <ellipse cx="212" cy="296" rx="190" ry="14" fill="#17180f" opacity=".16" />
      <Stack x={82} count={8} />
      <Stack x={214} count={5} />
      <Stack x={346} count={2} />
    </svg>
  );
}

export function Fire({ label }) {
  return (
    <svg className="art" viewBox="0 0 420 320" role="img" aria-label={label}>
      <g fill="#f4f1e4">
        <circle cx="52" cy="48" r="2.500" /><circle cx="118" cy="92" r="1.800" /><circle cx="330" cy="40" r="2.500" />
        <circle cx="376" cy="112" r="1.800" /><circle cx="286" cy="86" r="1.500" /><circle cx="78" cy="150" r="1.500" />
      </g>
      <ellipse cx="210" cy="272" rx="150" ry="20" fill="#575d37" />
      <g className="flame">
        <path d="M214 38c8 48 72 82 72 146 0 46-34 78-76 78s-76-32-76-76c0-38 26-54 34-88 14 10 22 24 24 40 16-24 26-58 22-100z" fill="#e8743b" />
        <path d="M216 122c4 32 38 48 38 84 0 32-20 54-44 54s-44-22-44-50c0-22 12-32 18-50 8 6 12 14 13 22 10-14 20-34 19-60z" fill="#f2b04b" />
        <path d="M212 190c2 16 18 24 18 42 0 16-9 27-20 27s-20-11-20-25c0-16 16-22 22-44z" fill="#fff3cf" />
      </g>
      <g>
        <path d="M112 252 290 282l-4 20-178-30z" fill="#6d4a2f" /><path d="M308 252 130 282l4 20 178-30z" fill="#8a6040" />
        <circle cx="309" cy="262" r="10.500" fill="#d9b48c" /><circle cx="309" cy="262" r="5" fill="none" stroke="#8a6040" strokeWidth="2" />
        <circle cx="111" cy="262" r="10.500" fill="#c19a72" /><circle cx="111" cy="262" r="5" fill="none" stroke="#6d4a2f" strokeWidth="2" />
      </g>
    </svg>
  );
}
