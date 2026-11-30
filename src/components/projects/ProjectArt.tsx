// Little Frutiger Aero scenes for the project tiles. Each one moves a little on hover.
// Every gradient id has a per-scene prefix so scenes never clash on one page.

export type ArtKey = 'hydrotwin' | 'grounding' | 'kairos' | 'mneme' | 'wiki' | 'kutu' | 'homelab';

const VB = '0 0 320 130';

function Gloss({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity=".85" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </linearGradient>
  );
}

function MiniFish({ x, y, s = 1, flip = false, color = '#ff8a2a' }: { x: number; y: number; s?: number; flip?: boolean; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M8 0 L15 -5 Q13 0 15 5 Z" fill={color} />
      <ellipse cx="0" cy="0" rx="9" ry="6" fill={color} />
      <ellipse cx="-1" cy="-2.5" rx="5" ry="1.6" fill="#fff" opacity=".6" />
      <circle cx="-4.5" cy="-1" r="1.6" fill="#fff" />
      <circle cx="-4.8" cy="-1" r=".9" fill="#0d2333" />
    </g>
  );
}

function Hydrotwin() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hy-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fdcff" /><stop offset="1" stopColor="#e6f7ff" /></linearGradient>
        <linearGradient id="hy-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38b6f0" /><stop offset=".6" stopColor="#0b7cc0" /><stop offset="1" stopColor="#064f80" /></linearGradient>
        <linearGradient id="hy-buoy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc38a" /><stop offset=".5" stopColor="#ff7a2a" /><stop offset="1" stopColor="#d8540c" /></linearGradient>
        <linearGradient id="hy-pod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fa6b5" /><stop offset=".45" stopColor="#f4fbff" /><stop offset="1" stopColor="#7e95a5" /></linearGradient>
        <radialGradient id="hy-sun"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#fffbe0" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="hy-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d9a0" /><stop offset="1" stopColor="#d9b56b" /></linearGradient>
      </defs>
      <rect width="320" height="48" fill="url(#hy-sky)" />
      <circle cx="276" cy="16" r="30" fill="url(#hy-sun)" />
      <circle cx="276" cy="16" r="9" fill="#fff" />
      <rect y="44" width="320" height="86" fill="url(#hy-sea)" />
      {/* light rays */}
      <g fill="#fff" opacity=".12">
        <path d="M70 46 L96 46 L60 130 L30 130 Z" />
        <path d="M200 46 L214 46 L196 130 L176 130 Z" />
        <path d="M250 46 L272 46 L262 130 L236 130 Z" />
      </g>
      <path d="M0 46 Q 20 40 40 46 T 80 46 T 120 46 T 160 46 T 200 46 T 240 46 T 280 46 T 320 46" fill="none" stroke="#fff" strokeWidth="2" opacity=".85" />
      {/* seabed */}
      <path d="M0 118 Q 60 108 120 116 T 240 112 T 320 118 V130 H0 Z" fill="url(#hy-sand)" />
      <g stroke="#2fa77a" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M30 120 Q 24 106 32 96 T 30 80" />
        <path d="M38 120 Q 44 110 38 100" />
        <path d="M292 118 Q 286 104 294 92" />
      </g>
      <circle cx="210" cy="117" r="3" fill="#fff" opacity=".7" />
      {/* buoy, cable, hydrophone */}
      <g className="art-bob">
        <line x1="128" y1="20" x2="128" y2="40" stroke="#465a66" strokeWidth="2" />
        <circle cx="128" cy="18" r="3.5" fill="#ffe04a" stroke="#c99a00" strokeWidth=".8" />
        <path d="M128 22 L140 26 L128 30 Z" fill="#36b2ef" />
        <ellipse cx="128" cy="45" rx="16" ry="8" fill="url(#hy-buoy)" />
        <ellipse cx="124" cy="41" rx="8" ry="2.4" fill="#fff" opacity=".7" />
        <g fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".9">
          <path d="M120 12 Q 116 18 120 24" /><path d="M136 12 Q 140 18 136 24" />
          <path d="M115 8 Q 108 18 115 28" opacity=".6" /><path d="M141 8 Q 148 18 141 28" opacity=".6" />
        </g>
      </g>
      <path d="M128 53 Q 132 72 128 90" stroke="#cfe9f7" strokeWidth="1.2" fill="none" />
      <rect x="123" y="88" width="10" height="20" rx="5" fill="url(#hy-pod)" />
      <g fill="none" stroke="#fff" className="art-pulse">
        <circle cx="128" cy="98" r="14" strokeWidth="1.4" opacity=".55" />
        <circle cx="128" cy="98" r="24" strokeWidth="1.1" opacity=".35" />
        <circle cx="128" cy="98" r="35" strokeWidth=".8" opacity=".2" />
      </g>
      <g className="art-swim">
        <MiniFish x={232} y={86} s={1.1} />
        <MiniFish x={62} y={70} s={0.8} flip color="#ffd32a" />
      </g>
      <g fill="none" stroke="#fff" opacity=".8">
        <circle cx="222" cy="72" r="2.5" /><circle cx="226" cy="62" r="1.6" /><circle cx="70" cy="58" r="1.8" />
      </g>
    </svg>
  );
}

function Grounding() {
  const langs: Array<[string, string]> = [
    ['the cup', '#0a86d0'],
    ['a xícara', '#3a9e1a'],
    ['la taza', '#e39612'],
    ['die Tasse', '#7a5af0'],
    ['컵', '#f05a3a'],
  ];
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="gr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8e1ff" /><stop offset="1" stopColor="#eef9ff" /></linearGradient>
        <linearGradient id="gr-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6e86c" /><stop offset="1" stopColor="#3f9e18" /></linearGradient>
        <linearGradient id="gr-mug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d9ae0" /><stop offset=".4" stopColor="#7fd6ff" /><stop offset="1" stopColor="#0b7cc0" /></linearGradient>
        <Gloss id="gr-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#gr-sky)" />
      <path d="M0 104 C 80 84, 160 112, 320 92 V130 H0 Z" fill="url(#gr-hill)" />
      <path d="M0 104 C 80 84, 160 112, 320 92" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      {/* photo */}
      <g transform="rotate(-4 95 64)">
        <rect x="34" y="14" width="124" height="100" rx="4" fill="#fff" stroke="#cfe2ee" />
        <rect x="42" y="22" width="108" height="72" fill="#fdf3dc" />
        <rect x="42" y="74" width="108" height="20" fill="#e7c99a" />
        <path d="M118 74 q -4 -16 6 -22 q 10 6 4 22 Z" fill="#5fbf2a" />
        <rect x="116" y="70" width="14" height="8" rx="2" fill="#c96a3a" />
        <rect x="60" y="54" width="20" height="22" rx="3" fill="url(#gr-mug)" />
        <path d="M80 60 q 9 0 9 7 q 0 7 -9 7" fill="none" stroke="#0b7cc0" strokeWidth="3" />
        <rect x="62" y="56" width="16" height="6" rx="2" fill="url(#gr-gloss)" />
        <path d="M66 50 q 3 -5 0 -9 M72 50 q 3 -5 0 -9" stroke="#b9cfdc" strokeWidth="1.4" fill="none" />
        <rect className="art-box" x="54" y="44" width="42" height="38" rx="2" fill="none" stroke="#0a86d0" strokeWidth="2" strokeDasharray="5 3" />
        {[[54, 44], [96, 44], [54, 82], [96, 82]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" fill="#fff" stroke="#0a86d0" strokeWidth="1.2" />
        ))}
        <rect x="54" y="33" width="38" height="11" rx="2" fill="#0a86d0" />
        <text x="58" y="41.5" fill="#fff" style={{ font: '600 8px var(--mono)' }}>cup .93</text>
        <text x="96" y="108" textAnchor="middle" fill="#8aa5b6" style={{ font: '8px var(--mono)' }}>IMG_0042</text>
      </g>
      {/* speech bubbles */}
      {langs.map(([t, c], i) => {
        const y = 10 + i * 22;
        const x = 186 + (i % 2) * 22;
        const w = 18 + t.length * 6.4;
        return (
          <g key={t} className="art-bubble" style={{ animationDelay: `${i * 0.08}s` }}>
            <rect x={x} y={y} width={w} height="17" rx="8.5" fill="#fff" stroke={c} strokeWidth="1.4" />
            <rect x={x + 2} y={y + 1.5} width={w - 4} height="6" rx="3" fill="url(#gr-gloss)" />
            <circle cx={x + 9} cy={y + 8.5} r="3.2" fill={c} />
            <text x={x + 16} y={y + 12} fill="#0d2333" style={{ font: '600 9.5px var(--font)' }}>{t}</text>
          </g>
        );
      })}
      <path d="M186 40 C 160 46, 140 50, 112 58" fill="none" stroke="#0a86d0" strokeWidth="1.2" strokeDasharray="3 3" opacity=".8" />
    </svg>
  );
}

function Kairos() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ka-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc8ff" /><stop offset=".65" stopColor="#d7efff" /><stop offset="1" stopColor="#ffe6c4" /></linearGradient>
        <radialGradient id="ka-sun" cx=".5" cy=".4"><stop offset="0" stopColor="#fffbe8" /><stop offset=".7" stopColor="#ffd86a" /><stop offset="1" stopColor="#f6a823" /></radialGradient>
        <linearGradient id="ka-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b2ee7c" /><stop offset="1" stopColor="#3f9e18" /></linearGradient>
        <linearGradient id="ka-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fdc56" /><stop offset="1" stopColor="#2f8a12" /></linearGradient>
        <Gloss id="ka-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#ka-sky)" />
      {/* sun rays + clock sun */}
      <g className="art-spin" style={{ transformOrigin: '96px 84px' }} stroke="#ffd86a" strokeWidth="3" strokeLinecap="round" opacity=".6">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="96" y1="44" x2="96" y2="36" transform={`rotate(${i * 30} 96 84)`} />
        ))}
      </g>
      <circle cx="96" cy="84" r="34" fill="url(#ka-sun)" />
      <ellipse cx="96" cy="66" rx="22" ry="10" fill="url(#ka-gloss)" />
      <g stroke="#b86a00" strokeLinecap="round">
        <line x1="96" y1="84" x2="96" y2="64" strokeWidth="3" />
        <line x1="96" y1="84" x2="110" y2="90" strokeWidth="3.5" />
      </g>
      <circle cx="96" cy="84" r="3" fill="#b86a00" />
      <path d="M0 96 C 60 76, 120 92, 180 86 S 280 70, 320 82 V130 H0 Z" fill="url(#ka-hill)" />
      <path d="M0 112 C 90 96, 180 118, 320 100 V130 H0 Z" fill="url(#ka-hill2)" />
      <path d="M0 112 C 90 96, 180 118, 320 100" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      {/* plan card */}
      <g transform="translate(196 14)">
        <rect width="104" height="86" rx="8" fill="#fff" stroke="#9fcbe6" />
        <rect width="104" height="18" rx="8" fill="#1d9ae0" />
        <rect y="10" width="104" height="8" fill="#1d9ae0" />
        <rect x="2" y="2" width="100" height="7" rx="4" fill="url(#ka-gloss)" />
        <text x="8" y="13" fill="#fff" style={{ font: '9px var(--pixel)' }}>TODAY</text>
        {[
          [26, 54, '#0a86d0', 'Focus'],
          [40, 30, '#7a5af0', '1:1'],
          [54, 40, '#3a9e1a', 'Lunch'],
          [68, 62, '#0a86d0', 'Focus'],
        ].map(([y, w, c, t]) => (
          <g key={`${y}`}>
            <text x="8" y={(y as number) + 8} fill="#6a8698" style={{ font: '7px var(--mono)' }}>{t as string}</text>
            <rect x="34" y={y as number} width={w as number} height="10" rx="3" fill={c as string} />
          </g>
        ))}
      </g>
      {/* paper plane + trail */}
      <path d="M150 40 C 170 20, 150 6, 176 12" fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="3 4" />
      <g className="art-fly">
        <path d="M176 12 L198 4 L186 22 L183 15 Z" fill="#fff" stroke="#1d9ae0" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M183 15 L198 4" stroke="#1d9ae0" strokeWidth="1" />
      </g>
      {/* clouds */}
      <g fill="#fff" opacity=".9">
        <ellipse cx="34" cy="26" rx="20" ry="8" /><ellipse cx="46" cy="20" rx="12" ry="9" />
        <ellipse cx="160" cy="60" rx="14" ry="5" opacity=".7" />
      </g>
    </svg>
  );
}

function Mneme() {
  // Constellation: [x, y, state] where state 2 = fresh, 1 = fading, 0 = cold
  const nodes: Array<[number, number, number]> = [
    [40, 40, 2], [70, 24, 1], [96, 52, 2], [62, 76, 0], [120, 30, 1], [150, 64, 2],
    [176, 34, 0], [200, 80, 1], [226, 50, 2], [252, 92, 0], [110, 98, 1], [30, 100, 0], [170, 104, 2],
  ];
  const links: Array<[number, number]> = [[0, 1], [1, 2], [0, 2], [2, 3], [2, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [3, 10], [10, 12], [12, 7], [3, 11], [6, 8]];
  const fill = ['#5a6f80', '#7fb4d6', '#9ff0ff'];
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="mn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1d48" /><stop offset=".6" stopColor="#173a7a" /><stop offset="1" stopColor="#1b6aa0" /></linearGradient>
        <radialGradient id="mn-glow"><stop offset="0" stopColor="#9ff0ff" stopOpacity=".9" /><stop offset="1" stopColor="#9ff0ff" stopOpacity="0" /></radialGradient>
        <radialGradient id="mn-flame" cx=".5" cy=".7"><stop offset="0" stopColor="#fff3a8" /><stop offset=".5" stopColor="#ffb020" /><stop offset="1" stopColor="#f05a1a" /></radialGradient>
        <Gloss id="mn-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#mn-sky)" />
      <g fill="#fff">
        {[[14, 12], [134, 10], [210, 16], [300, 40], [282, 112], [96, 120], [236, 122], [190, 8], [12, 64]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r=".9" opacity=".8" />
        ))}
      </g>
      <path d="M282 14 a 14 14 0 1 0 12 22 a 11 11 0 1 1 -12 -22 Z" fill="#fff6c8" />
      <g stroke="#7fb4d6" strokeWidth="1" opacity=".55">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y, s], i) => (
        <g key={i} className={s === 2 ? 'art-twinkle' : undefined} style={{ animationDelay: `${(i % 5) * 0.4}s` }}>
          {s === 2 && <circle cx={x} cy={y} r="11" fill="url(#mn-glow)" />}
          <circle cx={x} cy={y} r={s === 2 ? 4 : 3} fill={fill[s]} />
        </g>
      ))}
      {/* streak badge */}
      <g transform="translate(272 74)">
        <circle r="20" fill="#fff" opacity=".12" />
        <path d="M0 -15 C 8 -6, 11 0, 9 7 C 7 13, -7 13, -9 7 C -11 0, -6 -4, -3 -9 C -2 -4, 1 -3, 0 -15 Z" fill="url(#mn-flame)" />
        <ellipse cx="-2" cy="-2" rx="3" ry="5" fill="url(#mn-gloss)" />
        <text y="27" textAnchor="middle" fill="#fff" style={{ font: '9px var(--pixel)' }}>12 DAYS</text>
      </g>
    </svg>
  );
}

function Wiki() {
  const cards: Array<[number, number, string]> = [
    [24, 18, '#0a86d0'], [112, 10, '#3a9e1a'], [74, 66, '#7a5af0'], [164, 58, '#e39612'], [30, 86, '#3a9e1a'],
  ];
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wk-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9f7ff" /><stop offset="1" stopColor="#c7e8fb" /></linearGradient>
        <linearGradient id="wk-bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#d6eefc" /><stop offset="1" stopColor="#9fcbe6" /></linearGradient>
        <Gloss id="wk-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#wk-bg)" />
      <g fill="#fff" opacity=".7">
        <circle cx="290" cy="20" r="18" /><circle cx="20" cy="120" r="26" />
      </g>
      {/* links */}
      <g fill="none" stroke="#5fa9d6" strokeWidth="1.4" className="art-links">
        <path d="M70 34 C 90 30, 100 26, 112 26" />
        <path d="M60 48 C 66 60, 72 66, 80 72" />
        <path d="M150 34 C 166 42, 170 50, 180 60" />
        <path d="M118 82 C 136 82, 150 76, 164 74" />
        <path d="M56 100 C 64 96, 70 92, 80 88" />
      </g>
      {cards.map(([x, y, c]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="46" height="30" rx="4" fill="#fff" stroke="#9fcbe6" />
          <rect x={x} y={y} width="46" height="5" rx="2" fill={c} />
          <rect x={x + 6} y={y + 11} width="28" height="2.5" rx="1" fill="#b9d6e8" />
          <rect x={x + 6} y={y + 17} width="34" height="2.5" rx="1" fill="#d3e7f3" />
          <rect x={x + 6} y={y + 23} width="20" height="2.5" rx="1" fill="#d3e7f3" />
        </g>
      ))}
      {/* books */}
      <g transform="translate(214 74)">
        <rect x="0" y="30" width="80" height="12" rx="2" fill="#7a5af0" />
        <rect x="6" y="18" width="70" height="12" rx="2" fill="#3a9e1a" />
        <rect x="2" y="6" width="76" height="12" rx="2" fill="#0a86d0" />
        <g fill="#fff" opacity=".55"><rect x="4" y="8" width="72" height="3" rx="1.5" /><rect x="8" y="20" width="66" height="3" rx="1.5" /><rect x="2" y="32" width="76" height="3" rx="1.5" /></g>
      </g>
      {/* robot */}
      <g className="art-bob" transform="translate(232 18)">
        <line x1="22" y1="0" x2="22" y2="8" stroke="#5fa9d6" strokeWidth="2" />
        <circle cx="22" cy="0" r="3.5" fill="#86d346" />
        <rect x="2" y="8" width="40" height="30" rx="9" fill="url(#wk-bot)" stroke="#5fa9d6" />
        <rect x="8" y="16" width="28" height="14" rx="6" fill="#0d2a43" />
        <circle cx="16" cy="23" r="2.6" fill="#7fe0ff" /><circle cx="28" cy="23" r="2.6" fill="#7fe0ff" />
        <rect x="6" y="10" width="32" height="6" rx="3" fill="url(#wk-gloss)" />
        <rect x="8" y="40" width="28" height="12" rx="5" fill="url(#wk-bot)" stroke="#5fa9d6" />
      </g>
      <path d="M232 46 C 214 48, 200 56, 196 64" fill="none" stroke="#86d346" strokeWidth="1.6" strokeDasharray="3 3" />
      <g fill="#ffc928" className="art-twinkle">
        <path d="M200 20 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" />
        <path d="M290 64 l1.4 3.4 l3.4 1.4 l-3.4 1.4 l-1.4 3.4 l-1.4 -3.4 l-3.4 -1.4 l3.4 -1.4 Z" />
      </g>
    </svg>
  );
}

function Kutu() {
  const boxes: Array<[number, number, string, string]> = [
    [20, 82, '#0a86d0', 'wave'], [78, 82, '#3a9e1a', 'wind'], [136, 82, '#e39612', 'fire'],
    [48, 54, '#7a5af0', 'cloud'], [106, 54, '#f05a3a', 'drop'],
  ];
  const icon = (k: string) => {
    switch (k) {
      case 'wave': return <path d="M-9 2 q 4.5 -6 9 0 t 9 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />;
      case 'wind': return <g stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><line x1="0" y1="0" x2="0" y2="-8" /><line x1="0" y1="0" x2="7" y2="4" /><line x1="0" y1="0" x2="-7" y2="4" /></g>;
      case 'fire': return <path d="M0 -8 C 5 -3, 6 1, 4 5 C 2 8, -4 8, -5 4 C -6 0, -2 -2, 0 -8 Z" fill="#fff" />;
      case 'cloud': return <path d="M-7 4 a4 4 0 0 1 1 -8 a5 5 0 0 1 9 1 a3.5 3.5 0 0 1 4 7 Z" fill="#fff" />;
      default: return <path d="M0 -8 C 4 -2, 6 1, 6 3 a6 6 0 0 1 -12 0 C -6 1, -4 -2, 0 -8 Z" fill="#fff" />;
    }
  };
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ku-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd8ff" /><stop offset="1" stopColor="#e8f7ff" /></linearGradient>
        <linearGradient id="ku-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36b2ef" /><stop offset="1" stopColor="#0b6aa8" /></linearGradient>
        <Gloss id="ku-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#ku-sky)" />
      <g fill="#fff" opacity=".9"><ellipse cx="250" cy="22" rx="22" ry="8" /><ellipse cx="264" cy="16" rx="12" ry="9" /></g>
      <rect y="112" width="320" height="18" fill="url(#ku-sea)" />
      <path d="M0 113 Q 10 109 20 113 T 40 113 T 60 113 T 80 113 T 100 113 T 120 113 T 140 113 T 160 113 T 180 113 T 200 113 T 220 113 T 240 113 T 260 113 T 280 113 T 300 113 T 320 113" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".8" />
      <rect x="10" y="108" width="200" height="6" rx="1" fill="#8a6a4a" />
      {/* crane */}
      <g stroke="#e39612" strokeWidth="4" strokeLinecap="round" fill="none">
        <line x1="250" y1="110" x2="250" y2="24" />
        <line x1="214" y1="26" x2="300" y2="26" />
        <line x1="250" y1="44" x2="282" y2="26" strokeWidth="2" />
      </g>
      <g className="art-lift">
        <line x1="222" y1="26" x2="222" y2="52" stroke="#465a66" strokeWidth="1.4" />
        <g transform="translate(198 52)">
          <rect width="48" height="24" rx="2" fill="#1fb3a6" />
          <rect x="2" y="2" width="44" height="8" rx="2" fill="url(#ku-gloss)" />
          <g stroke="#000" strokeOpacity=".12">{[10, 18, 26, 34, 42].map((x) => <line key={x} x1={x} y1="3" x2={x} y2="22" />)}</g>
          <g transform="translate(24 13)"><path d="M-6 0 h12 M0 -6 v12" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></g>
        </g>
      </g>
      {boxes.map(([x, y, c, k]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <rect width="56" height="26" rx="2" fill={c} />
          <g stroke="#000" strokeOpacity=".12">{[8, 16, 24, 32, 40, 48].map((lx) => <line key={lx} x1={lx} y1="3" x2={lx} y2="23" />)}</g>
          <rect x="2" y="2" width="52" height="9" rx="2" fill="url(#ku-gloss)" />
          <g transform="translate(28 14)">{icon(k)}</g>
        </g>
      ))}
    </svg>
  );
}

function Homelab() {
  const bubbles: Array<[number, number, string]> = [
    [44, 30, 'dns'], [92, 14, 'vpn'], [234, 16, 'agent'], [282, 36, 'pulse'],
  ];
  const glyph = (k: string) => {
    switch (k) {
      case 'dns': return <g stroke="#0a86d0" strokeWidth="1.6" fill="none"><circle r="7" /><path d="M-7 0 h14 M0 -7 c -4 4, -4 10, 0 14 M0 -7 c 4 4, 4 10, 0 14" /></g>;
      case 'vpn': return <path d="M0 -8 L7 -5 V1 C 7 5, 3 8, 0 9 C -3 8, -7 5, -7 1 V-5 Z" fill="#3a9e1a" />;
      case 'agent': return <g><rect x="-7" y="-5" width="14" height="11" rx="4" fill="#7a5af0" /><circle cx="-2.5" cy="0" r="1.5" fill="#fff" /><circle cx="2.5" cy="0" r="1.5" fill="#fff" /><line x1="0" y1="-5" x2="0" y2="-9" stroke="#7a5af0" strokeWidth="1.5" /></g>;
      default: return <path d="M-8 0 h4 l2 -5 l3 9 l2 -4 h5" stroke="#e39612" strokeWidth="1.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />;
    }
  };
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hl-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6efff" /><stop offset="1" stopColor="#f4fbff" /></linearGradient>
        <linearGradient id="hl-desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d6a8" /><stop offset="1" stopColor="#c99d62" /></linearGradient>
        <linearGradient id="hl-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d6aa0" /><stop offset="1" stopColor="#0a2f4d" /></linearGradient>
        <linearGradient id="hl-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc8ff" /><stop offset="1" stopColor="#d7f0ff" /></linearGradient>
        <radialGradient id="hl-bub" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#eaf7ff" stopOpacity=".85" /><stop offset="1" stopColor="#9fd6f5" stopOpacity=".7" /></radialGradient>
        <Gloss id="hl-gloss" />
      </defs>
      <rect width="320" height="130" fill="url(#hl-wall)" />
      {/* window */}
      <rect x="140" y="8" width="52" height="40" rx="3" fill="url(#hl-win)" stroke="#fff" strokeWidth="3" />
      <line x1="166" y1="8" x2="166" y2="48" stroke="#fff" strokeWidth="2" />
      <ellipse cx="156" cy="40" rx="14" ry="5" fill="#a6e86c" />
      <rect y="100" width="320" height="30" fill="url(#hl-desk)" />
      <rect y="100" width="320" height="3" fill="#fff" opacity=".5" />
      {/* laptop */}
      <g transform="translate(118 50)">
        <rect x="0" y="0" width="86" height="52" rx="4" fill="#2b3b47" />
        <rect x="4" y="4" width="78" height="44" rx="2" fill="url(#hl-screen)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={10 + (i % 3) * 24} y={10 + Math.floor(i / 3) * 18} width="18" height="12" rx="2" fill={['#2fa8ec', '#47a21c', '#9a86ff', '#cf8c18', '#2fa8ec', '#47a21c'][i]} opacity=".9" />
        ))}
        <rect x="4" y="4" width="78" height="14" rx="2" fill="url(#hl-gloss)" opacity=".35" />
        <path d="M-10 52 H96 L90 58 H-4 Z" fill="#c9d6de" />
        <g className="art-blink">
          <circle cx="80" cy="55" r="1.5" fill="#86d346" />
          <circle cx="74" cy="55" r="1.5" fill="#36b2ef" />
        </g>
      </g>
      {/* plant */}
      <g transform="translate(262 72)">
        <path d="M10 28 L6 6 L26 6 L22 28 Z" fill="#e0533a" />
        <rect x="4" y="4" width="24" height="5" rx="2" fill="#f57a5a" />
        <path d="M16 4 C 6 -6, 2 -14, 8 -20 C 14 -12, 16 -6, 16 4 Z" fill="#3a9e1a" />
        <path d="M16 4 C 22 -8, 30 -12, 34 -8 C 30 0, 24 2, 16 4 Z" fill="#5fbf2a" />
        <path d="M16 4 C 12 -4, 14 -10, 18 -14" stroke="#2f8a12" strokeWidth="1.2" fill="none" />
      </g>
      {/* service bubbles linked to the laptop */}
      <g fill="none" stroke="#5fa9d6" strokeWidth="1.2" strokeDasharray="3 3" className="art-links">
        {bubbles.map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x} ${y + 14} C ${x} ${y + 40}, 161 ${y + 30}, 161 50`} />
        ))}
      </g>
      {bubbles.map(([x, y, k], i) => (
        <g key={k} className="art-float" style={{ animationDelay: `${i * 0.5}s` }}>
          <circle cx={x} cy={y} r="14" fill="url(#hl-bub)" stroke="#9fcbe6" />
          <ellipse cx={x - 4} cy={y - 7} rx="6" ry="2.5" fill="#fff" opacity=".9" />
          <g transform={`translate(${x} ${y + 1})`}>{glyph(k)}</g>
        </g>
      ))}
    </svg>
  );
}

const ART: Record<ArtKey, () => React.JSX.Element> = {
  hydrotwin: Hydrotwin,
  grounding: Grounding,
  kairos: Kairos,
  mneme: Mneme,
  wiki: Wiki,
  kutu: Kutu,
  homelab: Homelab,
};

export function ProjectArt({ art }: { art: ArtKey }) {
  const Scene = ART[art];
  return (
    <div className="thumb art">
      <Scene />
    </div>
  );
}
