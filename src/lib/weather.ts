'use client';

import { useSyncExternalStore } from 'react';

// Live Lisbon weather from Open-Meteo (free, no key). Fetched once per 30 minutes per browser session.

export type Sky = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

export interface Weather {
  temp: number;
  code: number;
  cloud: number;
  sky: Sky;
  label: string;
  icon: string;
}

const URL =
  'https://api.open-meteo.com/v1/forecast?latitude=38.7223&longitude=-9.1393&current=temperature_2m,weather_code,cloud_cover&timezone=Europe%2FLisbon';
const CACHE_KEY = 'lisbon-weather';
const MAX_AGE = 30 * 60 * 1000;

function describe(code: number, cloud: number): Pick<Weather, 'sky' | 'label' | 'icon'> {
  if (code >= 95) return { sky: 'storm', label: 'thunderstorm', icon: '⛈' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { sky: 'snow', label: 'snow', icon: '❄' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { sky: 'rain', label: code <= 57 ? 'drizzle' : 'rain', icon: '🌧' };
  if (code === 45 || code === 48) return { sky: 'fog', label: 'fog', icon: '🌫' };
  if (code === 3 || cloud >= 75) return { sky: 'cloudy', label: 'overcast', icon: '☁' };
  if (code === 2 || cloud >= 35) return { sky: 'cloudy', label: 'partly cloudy', icon: '⛅' };
  return { sky: 'clear', label: 'clear', icon: '☀' };
}

let current: Weather | null = null;
let started = false;
const listeners = new Set<() => void>();

function publish(w: Weather) {
  current = w;
  document.documentElement.dataset.weather = w.sky;
  listeners.forEach((l) => l());
}

async function load() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const { at, w } = JSON.parse(cached) as { at: number; w: Weather };
      if (Date.now() - at < MAX_AGE) return publish(w);
    }
  } catch {
    // storage blocked: fetch instead
  }
  try {
    const res = await fetch(URL);
    if (!res.ok) return;
    const data = (await res.json()) as { current?: { temperature_2m: number; weather_code: number; cloud_cover: number } };
    if (!data.current) return;
    const { temperature_2m: temp, weather_code: code, cloud_cover: cloud } = data.current;
    const w: Weather = { temp: Math.round(temp), code, cloud, ...describe(code, cloud) };
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), w }));
    } catch {
      // ignore
    }
    publish(w);
  } catch {
    // offline or blocked: the sky stays as designed
  }
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  if (!started) {
    started = true;
    void load();
  }
  return () => listeners.delete(fn);
}

export function useLisbonWeather(): Weather | null {
  return useSyncExternalStore(subscribe, () => current, () => null);
}
