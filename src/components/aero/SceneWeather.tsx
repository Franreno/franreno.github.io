'use client';

import type { CSSProperties } from 'react';
import { useLisbonWeather } from '@/lib/weather';

type Vars = CSSProperties & Record<`--${string}`, string>;

// Paints today's Lisbon weather into the day sky. Positions are fixed per index, so it renders the same everywhere.
export function SceneWeather() {
  const w = useLisbonWeather();
  if (!w || w.sky === 'clear') return null;

  const wet = w.sky === 'rain' || w.sky === 'storm';
  const drops = wet || w.sky === 'snow' ? (w.sky === 'snow' ? 46 : 70) : 0;

  return (
    <div className={`wx wx-${w.sky}`} aria-hidden="true">
      <div className="wx-overcast" />
      {w.sky === 'fog' && <div className="wx-fog" />}
      {drops > 0 &&
        Array.from({ length: drops }, (_, i) => {
          const x = (i * 37.3) % 100;
          const d = w.sky === 'snow' ? 7 + (i % 5) * 1.6 : 0.7 + (i % 4) * 0.18;
          const delay = -((i * 0.61) % d);
          return (
            <span
              key={i}
              className={w.sky === 'snow' ? 'flake' : 'drop'}
              style={{ '--x': `${x}%`, '--d': `${d}s`, '--delay': `${delay}s`, '--s': `${0.6 + (i % 3) * 0.3}` } as Vars}
            />
          );
        })}
      {w.sky === 'storm' && <div className="wx-flash" />}
    </div>
  );
}

/** "14° · rain" style line for the hero chip and the clock gadget. */
export function WeatherLine({ prefix = '' }: { prefix?: string }) {
  const w = useLisbonWeather();
  if (!w) return null;
  return (
    <span className="wx-line" title={`Live weather in Lisbon (Open-Meteo): ${w.label}, ${w.temp}°C`}>
      {prefix}
      {w.icon} {w.temp}° {w.label}
    </span>
  );
}
