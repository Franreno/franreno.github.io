'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { CSSProperties } from 'react';

// The avatar is a button: boop the cat and it says something and blows bubbles.

type Pop = { id: number; x: number; s: number; d: number };
type Vars = CSSProperties & Record<`--${string}`, string>;

const WORDS = ['mrrp!', 'blub blub', 'meow?', 'pop!', 'hi there', '✦ purr ✦'];

export function CatAvatar() {
  const [pops, setPops] = useState<Pop[]>([]);
  const [boops, setBoops] = useState(0);

  const boop = () => {
    const base = Date.now();
    const burst = Array.from({ length: 9 }, (_, i) => ({
      id: base + i,
      x: 8 + Math.random() * 84,
      s: 8 + Math.random() * 16,
      d: 0.9 + Math.random() * 0.9,
    }));
    const ids = new Set(burst.map((b) => b.id));
    setPops((current) => [...current, ...burst]);
    setBoops((n) => n + 1);
    setTimeout(() => setPops((current) => current.filter((b) => !ids.has(b.id))), 2000);
  };

  return (
    <button type="button" className="avatar cat" onClick={boop} aria-label="Boop the cat" title="Boop">
      <Image src="/pfp/cat_natal.png" alt="Francisco's avatar: a cat in a bow tie" width={136} height={136} priority />
      <svg className="snorkel" viewBox="0 0 136 136" aria-hidden="true">
        <rect x="30" y="38" width="76" height="34" rx="14" fill="rgba(160,230,255,.45)" stroke="#0b7cc0" strokeWidth="5" />
        <ellipse cx="54" cy="48" rx="12" ry="4" fill="#fff" opacity=".8" />
        <path d="M106 52 H118 V8" fill="none" stroke="#ff8a2a" strokeWidth="8" strokeLinecap="round" />
        <path d="M112 6 H124" stroke="#ff8a2a" strokeWidth="8" strokeLinecap="round" />
      </svg>
      {boops > 0 && (
        <span key={boops} className="speech" aria-live="polite">
          {WORDS[(boops - 1) % WORDS.length]}
        </span>
      )}
      {pops.map((b) => (
        <span
          key={b.id}
          className="pop"
          style={{ '--x': `${b.x}%`, '--s': `${b.s}px`, '--d': `${b.d}s` } as Vars}
        />
      ))}
    </button>
  );
}
