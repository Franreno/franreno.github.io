'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { Fish } from '@/components/aero/AeroScene';
import { store } from '@/lib/eggs';

type Vars = CSSProperties & Record<`--${string}`, string>;
type Flake = { id: number; x: number };

const MAX_GROWTH = 12;

// Click the bowl to drop food. The fish swims to it, eats it, and grows a little (remembered per browser).
export function Fishbowl() {
  const [flakes, setFlakes] = useState<Flake[]>([]);
  const [fishX, setFishX] = useState(50);
  const [growth, setGrowth] = useState(0);
  const [face, setFace] = useState<'left' | 'right'>('left');
  const [say, setSay] = useState<{ id: number; text: string } | null>(null);

  const feed = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.detail === 0 ? 50 : Math.min(85, Math.max(15, ((e.clientX - r.left) / r.width) * 100));
    const id = Date.now();
    setFlakes((f) => [...f, { id, x }]);
    setFace(x < fishX ? 'left' : 'right');
    setFishX(x);
    setTimeout(() => {
      setFlakes((f) => f.filter((fl) => fl.id !== id));
      setGrowth((g) => {
        const next = Math.min(MAX_GROWTH, g + 1);
        store.set('fishbowl-growth', String(next));
        return next;
      });
      setSay({ id, text: growth + 1 >= MAX_GROWTH ? 'I am enormous now.' : ['blub!', 'nom', 'more?', 'thank you'][id % 4] });
    }, 1100);
  };

  // Load the saved size after the first render, so server and client markup match.
  useEffect(() => {
    const t = setTimeout(() => setGrowth(Math.min(MAX_GROWTH, Number(store.get('fishbowl-growth') ?? '0'))), 0);
    return () => clearTimeout(t);
  }, []);

  const scale = 1 + growth * 0.06;

  return (
    <div className="bowl-wrap">
      <button type="button" className="fishbowl big" onClick={feed} aria-label="Feed the fish" title="Feed the fish">
        <span className="bowl-water" />
        {flakes.map((f) => (
          <span key={f.id} className="flake-food" style={{ '--x': `${f.x}%` } as Vars} />
        ))}
        <span className="bowl-fish" style={{ left: `${fishX}%`, '--scale': `${face === 'right' ? -scale : scale}`, '--scale-y': `${scale}` } as Vars}>
          <Fish color="orange" />
        </span>
        {say && (
          <span key={say.id} className="bowl-say" style={{ left: `${fishX}%` }}>
            {say.text}
          </span>
        )}
        <span className="bowl-gravel" />
        <span className="bowl-gloss" />
      </button>
      <span className="faint">Click the bowl to feed it</span>
    </div>
  );
}
