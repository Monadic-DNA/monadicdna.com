import './data-scene.css';

const ink = '#28193d';
const cream = '#fff9e9';
const gold = '#ffcb77';
const lilac = '#baa6f5';
const mint = '#83cbb4';

function Star({ x, y, size = 1 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d="M0-10 Q1-1 9 0 Q1 1 0 10 Q-1 1-9 0 Q-1-1 0-10Z"
      fill={gold}
      strokeWidth="1.3"
    />
  );
}

// A small version of the nucleotide, drawn for the phone and bell jar.
function Guide({ at }) {
  return (
    <g transform={at} strokeWidth="2.8">
      <path d="M-14 26v8h-7M14 26v8h7M-6-16l-10-15M11-13l16-9" strokeWidth="5" />
      <circle cx="-17" cy="-32" r="10" fill={gold} />
      <path d="M-22-35l3-2" stroke={cream} />
      <path d="M19-28l9-4 8 6-1 9-9 4-8-6Z" fill={mint} />
      <path
        d="M-7-21Q0-27 7-21L25-7Q30-3 27 6L20 24Q18 30 10 30H-10Q-18 30-20 24L-27 6Q-30-3-25-7Z"
        fill={lilac}
      />
      <path
        d="M-20 2Q-21-1-15-6L-4-15Q0-18 4-15L18-4Q22-1 20 5L14 20Q13 23 9 23H-9Q-13 23-15 19Z"
        fill={cream}
        stroke="none"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`} stroke="none">
          <ellipse cx="10" cy="3" rx="3.4" ry="4.5" fill={ink} />
          <circle cx="9" cy="1" r="1.3" fill="white" />
          <ellipse cx="14" cy="10" rx="4" ry="2" fill="#ff978d" />
        </g>
      ))}
      <path d="M-4 10Q0 18 4 10" fill="#ff978d" strokeWidth="2" />
      <circle cx="-25" cy="17" r="5" fill={cream} />
      <circle cx="25" cy="17" r="5" fill={cream} />
    </g>
  );
}

function FileIcon({ at }) {
  return (
    <g transform={at}>
      <path fill={cream} d="M0 0H31L45 14V59H0Z" />
      <path fill={gold} d="M31 0V14H45" />
      <path d="M14 14c0 17 17 17 17 34M31 14c0 17-17 17-17 34" strokeWidth="3" stroke="#70438c" />
      <path d="M16 17h13M19 24h7M19 38h7M16 45h13" strokeWidth="2.5" stroke="#438574" />
    </g>
  );
}

function Phone({ at, children }) {
  return (
    <g transform={at}>
      <rect width="78" height="131" x="3" y="3" rx="14" fill={ink} />
      <rect width="78" height="131" rx="14" fill={lilac} />
      <rect width="66" height="116" x="6" y="7" rx="9" fill={cream} strokeWidth="1.4" />
      <path d="M29 12h20M29 117h20" strokeWidth="3.5" />
      {children}
    </g>
  );
}

function Lock({ at }) {
  return (
    <g transform={at}>
      <path d="M-10 0v-8a10 10 0 0 1 20 0v8" strokeWidth="5" />
      <rect x="-17" y="-2" width="34" height="26" rx="6" fill={gold} />
      <circle cy="9" r="3" fill={ink} />
      <path d="M0 10v6" strokeWidth="3.5" />
    </g>
  );
}

function Flow({ path, tip }) {
  return (
    <g stroke="#613b7b" strokeWidth="2.6">
      <path d={path} strokeDasharray="3 7" className="data-flow" />
      <path d={tip} />
    </g>
  );
}

function ImportScene() {
  return (
    <>
      <Phone at="translate(119 20)">
        <Guide at="translate(39 60) scale(.73)" />
        <path d="M20 96h38m-31 7h24" stroke="#a08cc9" strokeWidth="3" />
      </Phone>
      <FileIcon at="translate(30 55) rotate(-12 23 30)" />
      <Flow path="M72 52Q95 26 127 55" tip="M114 55h13l-3-12" />
      <Star x={45} y={128} size={0.65} />
    </>
  );
}

function MatchScene() {
  return (
    <>
      <g transform="translate(28 44) rotate(-10 25 32)">
        <rect width="50" height="62" x="7" y="-6" rx="4" fill={gold} />
        <rect width="50" height="62" rx="4" fill="white" />
        <path d="M9 14h24M9 43h31M9 50h20" />
        <path d="M10 32l9-7 8 5 12-11" stroke="#438574" strokeWidth="3" />
      </g>
      <Phone at="translate(130 24)">
        <FileIcon at="translate(19 26) scale(.87)" />
        <circle cx="52" cy="78" r="14" fill={mint} />
        <path d="M45 78l5 5 9-11" strokeWidth="3" />
      </Phone>
      <Flow path="M82 63Q104 44 139 66" tip="M128 69l11-3-4-11" />
      <Guide at="translate(92 132) scale(.63)" />
    </>
  );
}

function AiScene() {
  return (
    <>
      <Phone at="translate(18 63) scale(.68)">
        <FileIcon at="translate(17 34)" />
      </Phone>
      <path d="M44 50V24Q44 16 52 16H84Q92 16 92 24V41Q92 49 84 49H63L52 58V49Z" fill="white" />
      <path d="M57 32h.1m10 0h.1m10 0h.1" strokeWidth="5" />
      <path d="M111 132V77a49 49 0 0 1 98 0v55" fill="#def4fb" />
      <ellipse cx="160" cy="132" rx="49" ry="10" fill="#b4dbec" />
      <path d="M119 77q0-24 19-34m-19 48v8" stroke="white" strokeWidth="6" />
      <Guide at="translate(162 97) scale(.94)" />
      <rect x="101" y="132" rx="8" width="118" height="16" fill={lilac} />
      <Lock at="translate(161 140) scale(.76)" />
      <Flow path="M91 38Q112 42 116 69" tip="M106 62l10 7 5-12" />
    </>
  );
}

function SaveScene() {
  return (
    <>
      <path d="M154 68a15 15 0 0 1-1-30 24 24 0 0 1 47-1 16 16 0 1 1 4 31Z" fill="white" />
      <Lock at="translate(177 44) scale(.63)" />
      <rect x="27" y="63" width="97" height="89" rx="12" fill={ink} />
      <rect x="24" y="58" width="97" height="89" rx="12" fill={mint} />
      <rect x="33" y="67" width="79" height="70" rx="7" fill={cream} />
      <circle cx="73" cy="102" r="25" fill={lilac} />
      <Lock at="translate(73 100) scale(.8)" />
      <path d="M33 79v10m0 26v10" strokeWidth="6" />
      <Guide at="translate(169 127) scale(.78)" />
      <Flow path="M95 57Q108 27 141 44" tip="M130 49l11-5-5-11" />
    </>
  );
}

const scenes = {
  file: [ImportScene, '#e8defa'],
  match: [MatchScene, '#d9eee0'],
  ai: [AiScene, '#fbe0d3'],
  save: [SaveScene, '#ffedbf'],
};

export default function DataScene({ scene }) {
  const [Drawing, color] = scenes[scene];
  return (
    <svg
      className="data-scene"
      viewBox="0 0 240 176"
      fill="none"
      stroke={ink}
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M15 91Q18 44 70 40Q104 4 147 25Q209 20 222 77Q248 151 153 159Q40 175 21 134Q11 119 15 91"
        fill={color}
        stroke="none"
      />
      <ellipse cx="120" cy="151" rx="94" ry="6" fill={ink} opacity=".1" stroke="none" />
      <Star x={scene === 'save' ? 45 : 108} y={scene === 'save' ? 31 : 17} size={0.8} />
      <Star x={224} y={95} size={0.72} />
      <Drawing />
    </svg>
  );
}
