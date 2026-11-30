'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Fish } from '@/components/aero/AeroScene';
import { onEgg, store, trigger } from '@/lib/eggs';

type Vars = CSSProperties & Record<`--${string}`, string>;

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const IDLE_MS = 60_000;
const GOLDFISH_ODDS = 1 / 30;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------------------
   Toast
   --------------------------------------------------------------------------- */
function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="egg-toast" role="status">
      {text}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Aquarium mode: the page floods, fish swim over everything, Esc drains it.
   --------------------------------------------------------------------------- */
const AQ_FISH: Array<{ color: 'orange' | 'aqua' | 'yellow'; y: number; w: number; d: number; delay: number; dir: 'l' | 'r' }> = [
  { color: 'orange', y: 48, w: 74, d: 16, delay: -2, dir: 'l' },
  { color: 'aqua', y: 62, w: 56, d: 21, delay: -9, dir: 'r' },
  { color: 'yellow', y: 74, w: 46, d: 13, delay: -5, dir: 'l' },
  { color: 'orange', y: 84, w: 38, d: 18, delay: -14, dir: 'r' },
  { color: 'aqua', y: 56, w: 34, d: 11, delay: -3, dir: 'l' },
  { color: 'yellow', y: 90, w: 60, d: 24, delay: -18, dir: 'r' },
];

function Aquarium({ onClose }: { onClose: () => void }) {
  const [draining, setDraining] = useState(false);
  const [blubs, setBlubs] = useState<Record<number, number>>({});

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.aquarium = 'on';
    return () => {
      delete root.dataset.aquarium;
    };
  }, []);

  useEffect(() => {
    if (!draining) return;
    const t = setTimeout(onClose, 1300);
    return () => clearTimeout(t);
  }, [draining, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDraining(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const blub = (i: number) => setBlubs((b) => ({ ...b, [i]: (b[i] ?? 0) + 1 }));

  return (
    <div className={`aquarium${draining ? ' draining' : ''}`}>
      <div className="aq-water">
        <svg className="aq-surface" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 20 Q 90 4 180 20 T 360 20 T 540 20 T 720 20 T 900 20 T 1080 20 T 1260 20 T 1440 20 V40 H0 Z" fill="rgba(120, 214, 255, 0.55)" />
          <path d="M0 20 Q 90 4 180 20 T 360 20 T 540 20 T 720 20 T 900 20 T 1080 20 T 1260 20 T 1440 20" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".85" />
        </svg>
        <div className="aq-caustics" />
      </div>
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          className="aq-bubble"
          style={{ '--x': `${(i * 6.3 + 3) % 100}%`, '--s': `${8 + (i % 5) * 6}px`, '--d': `${5 + (i % 4) * 2}s`, '--delay': `${-i * 0.7}s` } as Vars}
        />
      ))}
      {AQ_FISH.map((f, i) => (
        <div
          key={i}
          className={`aq-fish swim-${f.dir}`}
          style={{ '--y': `${f.y}vh`, '--w': `${f.w}px`, '--d': `${f.d}s`, '--delay': `${f.delay}s` } as Vars}
        >
          <button type="button" className="aq-fish-btn" onClick={() => blub(i)} aria-label="Boop the fish">
            <span key={blubs[i] ?? 0} className={blubs[i] ? 'aq-flip' : undefined}>
              <Fish color={f.color} />
            </span>
            {blubs[i] ? <span key={`b${blubs[i]}`} className="aq-blub">blub</span> : null}
          </button>
        </div>
      ))}
      <svg className="aq-floor" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 90 C 240 70, 480 100, 720 86 S 1200 66, 1440 88 V120 H0 Z" fill="#f3d9a0" />
        {[120, 160, 610, 640, 1180, 1320].map((x, i) => (
          <path key={x} className="aq-weed" d={`M${x} 92 C ${x - 14} 70, ${x + 14} 50, ${x} ${30 - (i % 2) * 20}`} stroke={i % 2 ? '#2fa77a' : '#3fbf8a'} strokeWidth="7" fill="none" strokeLinecap="round" />
        ))}
      </svg>
      <button type="button" className="btn primary aq-drain" onClick={() => setDraining(true)}>
        Pull the plug (Esc)
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Bubble screensaver: after a minute idle, glossy bubbles bounce around.
   --------------------------------------------------------------------------- */
function Screensaver({ onClose }: { onClose: () => void }) {
  const refs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const W = () => window.innerWidth;
    const H = () => window.innerHeight;
    const sizes = [150, 110, 90, 130, 70, 100, 60, 120, 80];
    const balls = sizes.map((s, i) => ({
      s,
      x: ((i * 0.37) % 1) * (W() - s),
      y: ((i * 0.61) % 1) * (H() - s),
      vx: (i % 2 ? 1 : -1) * (0.6 + (i % 3) * 0.35),
      vy: (i % 3 ? 1 : -1) * (0.5 + (i % 4) * 0.25),
    }));
    let raf = 0;
    const tick = () => {
      balls.forEach((b, i) => {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0 || b.x > W() - b.s) b.vx *= -1;
        if (b.y < 0 || b.y > H() - b.s) b.vy *= -1;
        const el = refs.current[i];
        if (el) el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const wake = () => onClose();
    const arm = setTimeout(() => {
      ['mousemove', 'keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, wake, { once: true }));
    }, 500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(arm);
      ['mousemove', 'keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((ev) => window.removeEventListener(ev, wake));
    };
  }, [onClose]);

  return (
    <div className="saver" aria-hidden="true">
      {[150, 110, 90, 130, 70, 100, 60, 120, 80].map((s, i) => (
        <span key={i} ref={(el) => { refs.current[i] = el; }} className="saver-bubble" style={{ width: s, height: s }}>
          {i === 0 && <Image src="/pfp/cat_natal.png" alt="" width={90} height={90} className="saver-cat" />}
        </span>
      ))}
      <div className="saver-hint">move the mouse to come back</div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Golden fish: rare at night, or summoned from the terminal. Click to catch it.
   --------------------------------------------------------------------------- */
function GoldenFish({ onCaught, onGone }: { onCaught: () => void; onGone: () => void }) {
  const [caught, setCaught] = useState(false);
  const [y] = useState(() => 18 + Math.random() * 50);
  return (
    <div
      className={`goldfish${caught ? ' caught' : ''}`}
      style={{ '--y': `${y}vh` } as Vars}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onGone();
      }}
    >
      <button
        type="button"
        className="goldfish-btn"
        aria-label="Catch the golden fish"
        onClick={() => {
          if (caught) return;
          setCaught(true);
          onCaught();
        }}
      >
        <svg viewBox="0 0 64 40" aria-hidden="true">
          <defs>
            <linearGradient id="gold-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff7c2" />
              <stop offset=".5" stopColor="#ffc928" />
              <stop offset="1" stopColor="#d98a00" />
            </linearGradient>
          </defs>
          <g className="fish-tail"><path d="M45 20 L62 5 Q55 20 62 35 Z" fill="url(#gold-body)" /></g>
          <path d="M18 8 Q28 -4 38 9 Z" fill="url(#gold-body)" />
          <ellipse cx="28" cy="20" rx="21" ry="14" fill="url(#gold-body)" stroke="#fff3a0" strokeWidth="1" />
          <ellipse cx="25" cy="11.5" rx="12" ry="4" fill="#fff" opacity=".7" />
          <circle cx="15" cy="17" r="3.6" fill="#fff" />
          <circle cx="14.2" cy="17.2" r="1.9" fill="#0d2333" />
          <path d="M8 23.5 Q10.5 25.5 13 23.5" stroke="#0d2333" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M30 6 l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 Z" fill="#fff" className="art-twinkle" />
        </svg>
        {caught && <span className="goldfish-sparkle" />}
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Controller
   --------------------------------------------------------------------------- */
export function EasterEggs() {
  const [aquarium, setAquarium] = useState(false);
  const [saver, setSaver] = useState(false);
  const [gold, setGold] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const keys = useRef<string[]>([]);

  // Konami code → aquarium
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      keys.current = [...keys.current, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (keys.current.join(',') === KONAMI.join(',')) {
        keys.current = [];
        trigger('aquarium');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Events from anywhere (terminal commands, badges)
  useEffect(() => {
    const offs = [
      onEgg('aquarium', () => setAquarium(true)),
      onEgg('screensaver', () => setSaver(true)),
      onEgg('goldfish', () => setGold(true)),
    ];
    return () => offs.forEach((off) => off());
  }, []);

  // Idle → screensaver
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const arm = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        if (document.visibilityState === 'visible' && !reducedMotion()) setSaver(true);
      }, IDLE_MS);
    };
    const events = ['mousemove', 'keydown', 'pointerdown', 'scroll', 'wheel', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, arm, { passive: true }));
    arm();
    return () => {
      clearTimeout(t);
      events.forEach((ev) => window.removeEventListener(ev, arm));
    };
  }, []);

  // Rare golden fish, night only
  useEffect(() => {
    if (document.documentElement.dataset.theme !== 'dark' || reducedMotion()) return;
    if (Math.random() >= GOLDFISH_ODDS) return;
    const t = setTimeout(() => setGold(true), 8000 + Math.random() * 12000);
    return () => clearTimeout(t);
  }, []);

  const caughtGold = () => {
    const n = Number(store.get('goldfish-caught') ?? '0') + 1;
    store.set('goldfish-caught', String(n));
    setToast(n === 1 ? '✨ You caught the golden fish! Very few people see it.' : `✨ Golden fish caught again. That makes ${n}.`);
  };

  return (
    <>
      {aquarium && <Aquarium onClose={() => setAquarium(false)} />}
      {saver && <Screensaver onClose={() => setSaver(false)} />}
      {gold && <GoldenFish onCaught={caughtGold} onGone={() => setGold(false)} />}
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </>
  );
}
