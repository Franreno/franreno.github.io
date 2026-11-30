'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { trigger } from '@/lib/eggs';
import { projects } from '@/lib/projects';

{/*
  Secret Aero command prompt. Type `help`.
*/}

type Line = { cmd?: string; out: ReactNode };

// One-liners from my wiki index, for `fortune`.
const FORTUNES = [
  'Conway’s Law: organizations adopt architectures that copy their org structures.',
  'Tsiolkovsky: Δv = vₑ · ln(m₀ / m₁). Staging exists because logarithms are cruel.',
  'Grad-CAM: weight the last conv layer by gradients, and the CNN shows where it looked.',
  'Mantel test: correlate two distance matrices with permutations. Watch the type-I inflation.',
  'Pesticide paradox: the same tests, run again and again, stop finding new bugs.',
  'PCEN destroys sustained tonals. Vessel engines are sustained tonals. Choose wisely.',
  'WireGuard: a VPN small enough to read in an afternoon.',
  'Rate limiting: a token bucket is a bucket that refills. That is the whole trick.',
  'Iodized salt: one of the cheapest IQ points humanity ever bought.',
  'Super-Earths stop being rocky at about 1.6 Earth radii. After that, mini-Neptunes.',
  'Parkinson’s law: work expands to fill the time available. So does a homelab.',
  'Zero-shot is a promise; a linear probe on frozen embeddings is a contract.',
];

const PAGES: Record<string, string> = {
  home: '/', work: '/work', research: '/research', projects: '/projects', now: '/now', uses: '/uses',
};

const COMMANDS = [
  'help', 'ls', 'cd', 'open', 'cat', 'whoami', 'fortune', 'ping', 'date', 'weather', 'theme', 'aquarium',
  'screensaver', 'summon', 'catsay', 'sudo', 'rm', 'hello', 'history', 'clear', 'exit',
];

async function lisbonWeather(): Promise<string> {
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=38.7223&longitude=-9.1393&current=temperature_2m,wind_speed_10m,weather_code&timezone=Europe%2FLisbon');
    const d = await r.json();
    return `Lisbon: ${Math.round(d.current.temperature_2m)}°C, wind ${Math.round(d.current.wind_speed_10m)} km/h (WMO code ${d.current.weather_code}).`;
  } catch {
    return 'The weather API did not answer. Look out of a window?';
  }
}

function lisbonTime() {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
}

function catsay(text: string) {
  const t = text || 'meow';
  const bar = '─'.repeat(t.length + 2);
  return `╭${bar}╮\n│ ${t} │\n╰${bar}╯\n   \\\n    \\   /\\_/\\\n       ( o.o )\n        > ^ <   ✦`;
}

const BANNER = `   ___                  ___                         _
  / _ \\ ___ _ _ ___     | _ \\_ _ ___ _ __  _ __| |_
 | (_) / -_) '_/ _ \\    |  _/ '_/ _ \\ '  \\| '_ \\  _|
  \\___/\\___|_| \\___/    |_| |_| \\___/_|_|_| .__/\\__|
                                           |_|
 franreno.com · Aero Command Prompt · type "help"`;

export default function TerminalPage() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([{ out: <pre className="t-banner">{BANNER}</pre> }]);
  const [input, setInput] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const print = (cmd: string, out: ReactNode) => setLines((l) => [...l, { cmd, out }]);

  const run = async (raw: string) => {
    const cmd = raw.trim();
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');
    if (cmd) setHist((h) => [...h, cmd]);

    switch ((name ?? '').toLowerCase()) {
      case '':
        return print(cmd, '');
      case 'help':
        return print(cmd, (
          <div className="t-help">
            {[
              ['ls [projects]', 'list pages or projects'],
              ['open <page|project>', 'go there (alias: cd)'],
              ['cat <project>', 'one-line summary of a project'],
              ['whoami', 'who runs this site'],
              ['fortune', 'a random line from my wiki'],
              ['ping lisbon', 'is Lisbon up? (it is)'],
              ['weather', 'live Lisbon weather'],
              ['date', 'time in Lisbon'],
              ['theme day|night', 'change the sky'],
              ['aquarium', 'flood the page'],
              ['screensaver', 'bubbles, right now'],
              ['summon goldfish', '???'],
              ['catsay <text>', 'the cat speaks'],
              ['history · clear · exit', 'the usual'],
            ].map(([c, d]) => (
              <div key={c}><b>{c}</b><span>{d}</span></div>
            ))}
          </div>
        ));
      case 'ls':
        if (arg.startsWith('proj')) {
          return print(cmd, projects.map((p) => `${(p.slug ?? '—').padEnd(14)} ${p.title}`).join('\n').replaceAll('—', '-'));
        }
        return print(cmd, `${Object.keys(PAGES).join('   ')}   terminal (you are here)`);
      case 'cd':
      case 'open': {
        const key = arg.toLowerCase().replace(/^\//, '');
        const proj = projects.find((p) => p.slug === key);
        const href = PAGES[key] ?? (proj ? `/projects/${proj.slug}` : undefined);
        if (!href) return print(cmd, `open: no page called "${arg}". Try "ls" or "ls projects".`);
        print(cmd, `Opening ${href} …`);
        setTimeout(() => router.push(href), 350);
        return;
      }
      case 'cat': {
        if (!arg) return print(cmd, catsay('cat what? try "cat kairos"'));
        const p = projects.find((x) => x.slug === arg.toLowerCase() || x.title.toLowerCase() === arg.toLowerCase());
        return print(cmd, p ? `${p.title}\n${p.text}` : `cat: ${arg}: no such project`);
      }
      case 'whoami':
        return print(cmd, 'Francisco Nogueira · software lead at blueOASIS · Lisbon\nBuilds data platforms by day, homelab agents by night.');
      case 'fortune':
        return print(cmd, `🥠 ${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}`);
      case 'ping': {
        const host = arg || 'lisbon';
        print(cmd, `PING ${host}: 56 data bytes`);
        [1, 2, 3].forEach((i) =>
          setTimeout(() => setLines((l) => [...l, { out: `64 bytes from ${host}: icmp_seq=${i} ttl=64 time=${(8 + Math.random() * 6).toFixed(1)} ms ${host.toLowerCase() === 'lisbon' ? '☀🐟' : ''}` }]), i * 450),
        );
        return;
      }
      case 'date':
        return print(cmd, `Lisbon: ${lisbonTime()}`);
      case 'weather':
        print(cmd, 'Asking the sky…');
        return print('', await lisbonWeather());
      case 'theme': {
        const t = arg === 'night' || arg === 'dark' ? 'dark' : arg === 'day' || arg === 'light' ? 'light' : null;
        if (!t) return print(cmd, 'theme: use "theme day" or "theme night"');
        document.documentElement.dataset.theme = t;
        try {
          localStorage.setItem('theme', t);
        } catch {
          // ignore
        }
        return print(cmd, t === 'dark' ? 'Diving under the sea. 🐠' : 'Back to the sky. ☁');
      }
      case 'aquarium':
        trigger('aquarium');
        return print(cmd, 'Opening the valves… press Esc to drain.');
      case 'screensaver':
        trigger('screensaver');
        return print(cmd, 'Bubbles. Move the mouse to come back.');
      case 'summon':
        if (arg.toLowerCase().startsWith('gold')) {
          trigger('goldfish');
          return print(cmd, 'Something shiny is swimming your way. Quick, click it! ✨');
        }
        return print(cmd, `summon: "${arg || '?'}" did not answer. Some things only come when called by name.`);
      case 'catsay':
        return print(cmd, <pre>{catsay(arg)}</pre>);
      case 'sudo':
        if (arg === 'make coffee') return print(cmd, '☕ Brewing… done. (This is the only command that always works.)');
        return print(cmd, `${arg || 'sudo'}: permission denied. Nice try.`);
      case 'rm':
        return print(cmd, 'rm: refusing to delete the internet. The cat is watching. 🐱');
      case 'hello':
      case 'hi':
      case 'ola':
      case 'olá':
        return print(cmd, 'Olá! 👋 Type "help" to see what I can do.');
      case 'history':
        return print(cmd, hist.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join('\n') || '(empty)');
      case 'clear':
        return setLines([]);
      case 'exit':
        print(cmd, 'Bye! 👋');
        setTimeout(() => router.push('/'), 400);
        return;
      default:
        return print(cmd, `${name}: command not found. Type "help".`);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const v = input;
      setInput('');
      setHIdx(-1);
      void run(v);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = hIdx === -1 ? hist.length - 1 : Math.max(0, hIdx - 1);
      if (hist[i] !== undefined) {
        setHIdx(i);
        setInput(hist[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (hIdx === -1) return;
      const i = hIdx + 1;
      if (i >= hist.length) {
        setHIdx(-1);
        setInput('');
      } else {
        setHIdx(i);
        setInput(hist[i]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = COMMANDS.filter((c) => c.startsWith(input.trim().toLowerCase()));
      if (matches.length === 1) setInput(`${matches[0]} `);
      else if (matches.length > 1) print(input, matches.join('   '));
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="t-wrap">
      <section className="win t-win" onClick={() => inputRef.current?.focus()}>
        <div className="win-bar">
          C:\FRANRENO\AERO.EXE
          <span className="dots"><i /><i /><i /></span>
        </div>
        <div className="t-body" ref={bodyRef}>
          {lines.map((l, i) => (
            <div key={i} className="t-line">
              {l.cmd !== undefined && l.cmd !== '' && (
                <div className="t-cmd"><span className="t-prompt">franreno@aero:~$</span> {l.cmd}</div>
              )}
              {l.out !== '' && <div className="t-out">{l.out}</div>}
            </div>
          ))}
          <label className="t-input">
            <span className="t-prompt">franreno@aero:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              aria-label="Command"
            />
          </label>
        </div>
      </section>
      <p className="faint" style={{ textAlign: 'center', marginTop: 14 }}>Tab completes · ↑ ↓ history · Ctrl+L clears</p>
    </div>
  );
}
