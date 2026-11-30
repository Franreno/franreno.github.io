import type { CSSProperties } from 'react';

// Fixed, decorative background: a Frutiger Aero sky by day, a sunlit sea by night.
// Every moving part animates only transform or opacity, so it stays on the compositor.

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Shared gradients. Rendered at 0×0 (not display:none, which breaks gradient refs). */
function SceneDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="aero-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f4fbff" />
          <stop offset="1" stopColor="#cbe7fa" />
        </linearGradient>
        <linearGradient id="aero-swoosh-a" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stopColor="#8ee04f" stopOpacity="0" />
          <stop offset=".3" stopColor="#8ee04f" />
          <stop offset=".7" stopColor="#36b2ef" />
          <stop offset="1" stopColor="#36b2ef" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="aero-swoosh-b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stopColor="#36b2ef" stopOpacity="0" />
          <stop offset=".35" stopColor="#5fd3ff" />
          <stop offset=".75" stopColor="#b6f06d" />
          <stop offset="1" stopColor="#b6f06d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="aero-swoosh-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="aero-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fe3ff" />
          <stop offset=".5" stopColor="#1fa4ec" />
          <stop offset="1" stopColor="#0b5fa8" />
        </linearGradient>
        <linearGradient id="fish-orange" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset=".5" stopColor="#ff8a2a" />
          <stop offset="1" stopColor="#e0560f" />
        </linearGradient>
        <linearGradient id="fish-aqua" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8f6ff" />
          <stop offset=".5" stopColor="#36c6e8" />
          <stop offset="1" stopColor="#0b7fb0" />
        </linearGradient>
        <linearGradient id="fish-yellow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6a8" />
          <stop offset=".5" stopColor="#ffd32a" />
          <stop offset="1" stopColor="#e59a00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Cloud({ style }: { style: Vars }) {
  return (
    <div className="cloud" style={style}>
      <svg viewBox="0 0 220 100" aria-hidden="true">
        <g fill="url(#aero-cloud)">
          <circle cx="62" cy="60" r="30" />
          <circle cx="102" cy="44" r="40" />
          <circle cx="150" cy="54" r="32" />
          <circle cx="184" cy="68" r="20" />
          <rect x="34" y="60" width="168" height="32" rx="16" />
        </g>
        <ellipse cx="96" cy="26" rx="24" ry="8" fill="#fff" opacity=".85" />
        <ellipse cx="148" cy="38" rx="12" ry="4.5" fill="#fff" opacity=".7" />
      </svg>
    </div>
  );
}

export function Fish({ color = 'orange' }: { color?: 'orange' | 'aqua' | 'yellow' }) {
  const fill = `url(#fish-${color})`;
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true">
      <g className="fish-tail">
        <path d="M45 20 L62 7 Q56 20 62 33 Z" fill={fill} />
      </g>
      <path d="M18 8 Q28 -3 38 9 Z" fill={fill} opacity=".9" />
      <ellipse cx="28" cy="20" rx="21" ry="14" fill={fill} />
      {color === 'orange' && (
        <g fill="#fff" opacity=".9">
          <path d="M22 7.5 Q26 20 22 32.5 L27 33.6 Q31 20 27 6.4 Z" />
          <path d="M36 9.5 Q39 20 36 30.5 L39.5 29 Q42 20 39.5 11 Z" />
        </g>
      )}
      <path d="M26 24 Q30 31 36 27" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="25" cy="11.5" rx="12" ry="4" fill="#fff" opacity=".55" />
      <circle cx="15" cy="17" r="3.6" fill="#fff" />
      <circle cx="14.2" cy="17.2" r="1.9" fill="#0d2333" />
      <circle cx="13.5" cy="16.3" r=".7" fill="#fff" />
      <path d="M8 23.5 Q10.5 25.5 13 23.5" stroke="#0d2333" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="20" cy="23" rx="2.2" ry="1.3" fill="#ff7aa8" opacity=".55" />
    </svg>
  );
}

function Butterfly() {
  const wing = (
    <>
      <path d="M30 25 C 18 1, -1 6, 4 20 C 7 28, 20 30, 30 25 Z" fill="url(#aero-wing)" />
      <path d="M30 27 C 20 34, 7 44, 13 47 C 21 49, 28 39, 30 27 Z" fill="url(#aero-wing)" />
      <ellipse cx="14" cy="13" rx="6" ry="3" fill="#fff" opacity=".6" transform="rotate(-25 14 13)" />
      <circle cx="9" cy="20" r="1.6" fill="#fff" opacity=".8" />
    </>
  );
  return (
    <div className="butterfly">
      <svg viewBox="0 0 60 50" aria-hidden="true">
        <g className="wing-l">{wing}</g>
        <g className="wing-r">
          <g transform="translate(60 0) scale(-1 1)">{wing}</g>
        </g>
        <ellipse cx="30" cy="27" rx="2.2" ry="11" fill="#14324a" />
        <path d="M30 17 Q26 8 22 6 M30 17 Q34 8 38 6" stroke="#14324a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="22" cy="6" r="1.4" fill="#14324a" />
        <circle cx="38" cy="6" r="1.4" fill="#14324a" />
      </svg>
    </div>
  );
}

function Swoosh() {
  const a = 'M-120 470 C 280 300, 700 600, 1080 400 S 1500 260, 1600 300';
  const b = 'M-120 540 C 320 430, 760 660, 1140 480 S 1500 390, 1600 430';
  return (
    <div className="swoosh">
      <svg viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <path d={a} stroke="url(#aero-swoosh-a)" strokeWidth="120" opacity=".22" vectorEffect="non-scaling-stroke" />
          <path d={a} stroke="url(#aero-swoosh-a)" strokeWidth="38" opacity=".38" vectorEffect="non-scaling-stroke" />
          <path d={a} stroke="url(#aero-swoosh-line)" strokeWidth="2.5" opacity=".9" vectorEffect="non-scaling-stroke" />
          <path d={b} stroke="url(#aero-swoosh-b)" strokeWidth="70" opacity=".2" vectorEffect="non-scaling-stroke" />
          <path d={b} stroke="url(#aero-swoosh-line)" strokeWidth="1.5" opacity=".75" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  );
}

// [left %, size px, duration s, delay s] — fixed values keep server and client markup identical.
const BUBBLES: Array<[number, number, number, number]> = [
  [4, 18, 19, -3], [11, 30, 26, -15], [19, 12, 17, -8], [28, 22, 23, -19],
  [37, 14, 18, -2], [46, 34, 29, -12], [58, 16, 20, -6], [66, 26, 25, -21],
  [74, 12, 16, -10], [82, 20, 22, -4], [90, 30, 28, -17], [96, 14, 18, -13],
];

const BOKEH: Array<[number, number, number, number]> = [
  // [left %, top %, size px, duration s]
  [8, 18, 120, 11], [22, 62, 70, 9], [41, 12, 46, 13], [63, 70, 140, 12],
  [78, 34, 60, 10], [90, 78, 90, 14], [52, 44, 34, 8],
];

const FISH: Array<{ color: 'orange' | 'aqua' | 'yellow'; y: number; w: number; d: number; delay: number; dir: 'l' | 'r' }> = [
  { color: 'orange', y: 30, w: 64, d: 46, delay: -8, dir: 'l' },
  { color: 'aqua', y: 58, w: 44, d: 58, delay: -30, dir: 'r' },
  { color: 'yellow', y: 76, w: 36, d: 38, delay: -20, dir: 'l' },
];

export function AeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <SceneDefs />

      <div className="scene-day">
        <div className="sun" />
        <div className="flare f1" />
        <div className="flare f2" />
        <div className="flare f3" />
        <Cloud style={{ '--x': '6vw', '--y': '10vh', '--w': '230px', '--d': '160s', '--delay': '-40s' }} />
        <Cloud style={{ '--x': '58vw', '--y': '22vh', '--w': '170px', '--d': '190s', '--delay': '-120s' }} />
        <Cloud style={{ '--x': '30vw', '--y': '4vh', '--w': '130px', '--d': '140s', '--delay': '-85s', opacity: 0.8 } as Vars} />
        <Cloud style={{ '--x': '84vw', '--y': '46vh', '--w': '200px', '--d': '210s', '--delay': '-10s', opacity: 0.7 } as Vars} />
        <Butterfly />
      </div>

      <div className="scene-night">
        <div className="rays">
          {[12, 30, 52, 70, 86].map((x, i) => (
            <span key={x} className="ray" style={{ '--x': `${x}%`, '--w': `${60 + (i % 3) * 40}px`, '--delay': `${-i * 2}s` } as Vars} />
          ))}
        </div>
        {FISH.map((f) => (
          <div
            key={f.color}
            className={`fish swim-${f.dir}`}
            style={{ '--y': `${f.y}vh`, '--w': `${f.w}px`, '--d': `${f.d}s`, '--delay': `${f.delay}s` } as Vars}
          >
            <div className="fish-bob">
              <Fish color={f.color} />
            </div>
          </div>
        ))}
      </div>

      <Swoosh />

      {BOKEH.map(([x, y, s, d]) => (
        <span key={`${x}-${y}`} className="bokeh" style={{ '--x': `${x}%`, '--y': `${y}%`, '--s': `${s}px`, '--d': `${d}s` } as Vars} />
      ))}

      {BUBBLES.map(([x, s, d, delay]) => (
        <span key={x} className="rise" style={{ '--x': `${x}%`, '--s': `${s}px`, '--d': `${d}s`, '--delay': `${delay}s` } as Vars}>
          <i />
        </span>
      ))}
    </div>
  );
}
