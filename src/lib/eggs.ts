// Tiny event bus for the easter eggs, so the terminal, the Konami code and the eggs can trigger each other.

export type EggEvent = 'aquarium' | 'screensaver' | 'goldfish';

const NAME = (e: EggEvent) => `aero:${e}`;

export function trigger(e: EggEvent) {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(NAME(e)));
}

export function onEgg(e: EggEvent, fn: () => void) {
  window.addEventListener(NAME(e), fn);
  return () => window.removeEventListener(NAME(e), fn);
}

/** localStorage that never throws (private windows, blocked storage). */
export const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  },
};
