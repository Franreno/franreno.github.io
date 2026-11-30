import type { CSSProperties } from 'react';

// Footer ground: a glossy meadow by day, a seabed by night.
type Vars = CSSProperties & Record<`--${string}`, string>;

function Daisy({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="sway" style={{ '--delay': `${delay}s` } as Vars}>
        <path d="M0 0 Q2 -14 0 -26" stroke="#3f9e1a" strokeWidth="2" fill="none" />
        <g transform="translate(0 -28)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
            <ellipse key={r} cx="0" cy="-6" rx="2.6" ry="5.5" fill="#fff" transform={`rotate(${r})`} />
          ))}
          <circle r="3.6" fill="#ffc928" />
          <circle cx="-1" cy="-1.2" r="1.3" fill="#fff6c4" />
        </g>
      </g>
    </g>
  );
}

function Dandelion({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sway" style={{ '--delay': `${delay}s` } as Vars}>
        <path d="M0 0 Q-3 -18 0 -36" stroke="#4aa821" strokeWidth="1.6" fill="none" />
        <g transform="translate(0 -40)" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity=".95">
          {Array.from({ length: 16 }, (_, i) => i * 22.5).map((r) => (
            <g key={r} transform={`rotate(${r})`}>
              <line x1="0" y1="0" x2="0" y2="-8" />
              <circle cx="0" cy="-9" r="1.1" fill="#fff" stroke="none" />
            </g>
          ))}
          <circle r="1.8" fill="#e8f5d8" stroke="none" />
        </g>
      </g>
    </g>
  );
}

function Seaweed({ x, h, delay = 0, color = '#3fbf8a' }: { x: number; h: number; delay?: number; color?: string }) {
  return (
    <g transform={`translate(${x} 140)`}>
      <g className="sway slow" style={{ '--delay': `${delay}s` } as Vars}>
        <path
          d={`M0 0 C -10 ${-h * 0.25}, 10 ${-h * 0.5}, 0 ${-h * 0.75} S -6 ${-h}, 2 ${-h}`}
          stroke={color}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M0 0 C -10 ${-h * 0.25}, 10 ${-h * 0.5}, 0 ${-h * 0.75}`}
          stroke="#fff"
          strokeWidth="1.2"
          fill="none"
          opacity=".35"
          transform="translate(-1.5 0)"
        />
      </g>
    </g>
  );
}

export function Landscape() {
  return (
    <svg className="land" viewBox="0 0 1440 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9ec7e" />
          <stop offset="1" stopColor="#6cc13a" />
        </linearGradient>
        <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ce55a" />
          <stop offset=".45" stopColor="#52b324" />
          <stop offset="1" stopColor="#2f8a12" />
        </linearGradient>
        <linearGradient id="hill-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sand-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c5a73" />
          <stop offset="1" stopColor="#0e3a4f" />
        </linearGradient>
        <linearGradient id="sand-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b7a8c" />
          <stop offset="1" stopColor="#123f52" />
        </linearGradient>
        <linearGradient id="starfish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb08a" />
          <stop offset="1" stopColor="#f0603a" />
        </linearGradient>
      </defs>

      <g className="land-day">
        <path d="M0 78 C 200 38, 380 58, 560 68 S 900 28, 1100 52 S 1360 58, 1440 46 V140 H0 Z" fill="url(#hill-back)" />
        <path d="M0 104 C 240 68, 460 110, 720 92 S 1160 58, 1440 94 V140 H0 Z" fill="url(#hill-front)" />
        <path d="M0 104 C 240 68, 460 110, 720 92 S 1160 58, 1440 94 V108 C 1160 72, 980 104, 720 106 S 240 84, 0 118 Z" fill="url(#hill-shine)" />
        <path d="M0 104 C 240 68, 460 110, 720 92 S 1160 58, 1440 94" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />
        <Daisy x={130} y={96} delay={-1} />
        <Daisy x={168} y={102} s={0.8} delay={-2.5} />
        <Dandelion x={300} y={100} delay={-1.8} />
        <Daisy x={512} y={104} s={0.9} delay={-0.5} />
        <Daisy x={880} y={86} delay={-3} />
        <Dandelion x={930} y={84} delay={-0.7} />
        <Daisy x={1210} y={82} s={0.85} delay={-2} />
        <Daisy x={1250} y={88} delay={-4} />
        <Dandelion x={1360} y={96} delay={-2.6} />
      </g>

      <g className="land-night">
        <Seaweed x={90} h={70} delay={-1} />
        <Seaweed x={110} h={46} delay={-2} color="#2fa77a" />
        <Seaweed x={640} h={84} delay={-3} />
        <Seaweed x={662} h={58} delay={-0.5} color="#2fa77a" />
        <Seaweed x={1180} h={66} delay={-2.2} />
        <Seaweed x={1330} h={90} delay={-1.4} color="#2fa77a" />
        <path d="M0 96 C 220 72, 420 92, 640 86 S 1020 66, 1440 84 V140 H0 Z" fill="url(#sand-back)" />
        <path d="M0 116 C 260 96, 520 122, 780 110 S 1200 92, 1440 112 V140 H0 Z" fill="url(#sand-front)" />
        <path d="M0 116 C 260 96, 520 122, 780 110 S 1200 92, 1440 112" fill="none" stroke="#7fd6ff" strokeOpacity=".35" strokeWidth="1.5" />
        <g transform="translate(420 112) rotate(-12)">
          <path
            d="M0 -12 L3.5 -4 L12 -3.5 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5 L-5.5 2 L-12 -3.5 L-3.5 -4 Z"
            fill="url(#starfish)"
            stroke="#ffd2bd"
            strokeWidth=".8"
            strokeLinejoin="round"
          />
          <ellipse cx="-2" cy="-4" rx="4" ry="1.6" fill="#fff" opacity=".55" />
        </g>
        <ellipse cx="980" cy="104" rx="9" ry="4.5" fill="#cfe9f5" opacity=".7" />
        <ellipse cx="996" cy="107" rx="5" ry="3" fill="#9cc7da" opacity=".7" />
        <ellipse cx="240" cy="118" rx="6" ry="3" fill="#9cc7da" opacity=".5" />
      </g>
    </svg>
  );
}
