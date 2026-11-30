'use client';

import { useSyncExternalStore } from 'react';
import { WeatherLine } from './SceneWeather';

// A Vista-style sidebar clock that shows the time in Lisbon.

const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => 0; // server render shows a neutral 10:10

const lisbon = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Lisbon',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

function timeIn(sec: number) {
  if (sec === 0) return { h: 10, m: 10, s: 0, label: '' };
  const parts = lisbon.formatToParts(new Date(sec * 1000));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const h = get('hour');
  const m = get('minute');
  return { h, m, s: get('second'), label: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
}

export function AeroClock() {
  const sec = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { h, m, s, label } = timeIn(sec);

  return (
    <div className="gadget" aria-label={label ? `Time in Lisbon: ${label}` : 'Lisbon clock'}>
      <svg viewBox="0 0 100 100" className="clock" aria-hidden="true">
        <defs>
          <linearGradient id="clk-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".5" stopColor="#b8d4e6" />
            <stop offset="1" stopColor="#6f97b3" />
          </linearGradient>
          <radialGradient id="clk-face" cx=".5" cy=".62" r=".6">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".7" stopColor="#e6f5ff" />
            <stop offset="1" stopColor="#b9dff7" />
          </radialGradient>
          <radialGradient id="clk-face-n" cx=".5" cy=".62" r=".6">
            <stop offset="0" stopColor="#174a70" />
            <stop offset=".7" stopColor="#0d3352" />
            <stop offset="1" stopColor="#082339" />
          </radialGradient>
          <linearGradient id="clk-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="clk-cap" cx=".35" cy=".35" r=".7">
            <stop offset="0" stopColor="#bff0ff" />
            <stop offset="1" stopColor="#0b7cc0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#clk-rim)" />
        <circle cx="50" cy="50" r="43" className="clk-face" />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1="50"
            y1="11"
            x2="50"
            y2={i % 3 === 0 ? 18 : 15}
            className="clk-tick"
            strokeWidth={i % 3 === 0 ? 2.6 : 1.4}
            strokeLinecap="round"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        <line x1="50" y1="52" x2="50" y2="29" className="clk-hand" strokeWidth="4" strokeLinecap="round"
          transform={`rotate(${(h % 12) * 30 + m * 0.5} 50 50)`} />
        <line x1="50" y1="53" x2="50" y2="18" className="clk-hand" strokeWidth="2.6" strokeLinecap="round"
          transform={`rotate(${m * 6 + s * 0.1} 50 50)`} />
        {sec !== 0 && (
          <g transform={`rotate(${s * 6} 50 50)`}>
            <line x1="50" y1="60" x2="50" y2="15" stroke="#3a9e1a" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="50" cy="18" r="2.2" fill="#86d346" />
          </g>
        )}
        <circle cx="50" cy="50" r="4" fill="url(#clk-cap)" stroke="#fff" strokeWidth="1" />
        <ellipse cx="50" cy="29" rx="33" ry="19" fill="url(#clk-gloss)" />
      </svg>
      <span className="gadget-label">Lisbon{label && ` · ${label}`}</span>
      <span className="gadget-label"><WeatherLine /></span>
    </div>
  );
}
