import type { Metadata } from 'next';
import Link from 'next/link';
import { Chapter, Code, NextProject, ProjectHeader, Stats, Table } from '@/components/projects/Kit';
import { ReviewDeck } from '@/components/projects/ReviewDeck';
import { Figure, Heatmap, LineChart } from '@/components/viz/Charts';

export const metadata: Metadata = {
  title: 'Mneme · Francisco Nogueira',
  description: 'A small daily game that keeps a personal wiki in memory: streaks, XP and a map of notes that fade.',
};

// Deterministic pseudo-random numbers, so server and client render the same picture.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const REGIONS: Array<{ name: string; cx: number; cy: number; rx: number; ry: number; n: number; warmth: number }> = [
  { name: 'BIOACOUSTICS', cx: 170, cy: 110, rx: 140, ry: 80, n: 26, warmth: 0.75 },
  { name: 'SOFTWARE ENG.', cx: 560, cy: 100, rx: 150, ry: 74, n: 24, warmth: 0.35 },
  { name: 'VISION + XAI', cx: 380, cy: 200, rx: 110, ry: 62, n: 16, warmth: 0.6 },
  { name: 'HOMELAB', cx: 130, cy: 260, rx: 96, ry: 50, n: 10, warmth: 0.9 },
  { name: 'SPACE', cx: 610, cy: 262, rx: 92, ry: 46, n: 8, warmth: 0.2 },
];

function KnowledgeMap() {
  const r = rng(7);
  const nodes = REGIONS.flatMap((g) =>
    Array.from({ length: g.n }, () => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 0.85;
      const x = g.cx + Math.cos(a) * g.rx * d;
      const y = g.cy + Math.sin(a) * g.ry * d;
      const t = r();
      const state = t < g.warmth * 0.45 ? 3 : t < g.warmth ? 2 : t < g.warmth + 0.25 ? 1 : 0;
      return { x, y, state };
    }),
  );
  const color = ['#5d7184', '#7fa9c6', '#7fe0ff', '#c8fbff'];
  return (
    <div className="diagram kmap">
      <svg viewBox="0 0 760 330" role="img" aria-label="Map of the wiki: domains as regions, notes as dots. Bright dots were reviewed recently; grey dots are fading.">
        <defs>
          <linearGradient id="km-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1d48" />
            <stop offset="1" stopColor="#14507e" />
          </linearGradient>
          <radialGradient id="km-glow">
            <stop offset="0" stopColor="#9ff0ff" stopOpacity=".9" />
            <stop offset="1" stopColor="#9ff0ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="km-region">
            <stop offset="0" stopColor="#5fd3ff" stopOpacity=".22" />
            <stop offset="1" stopColor="#5fd3ff" stopOpacity="0.03" />
          </radialGradient>
        </defs>
        <rect width="760" height="330" rx="10" fill="url(#km-sky)" />
        {REGIONS.map((g) => (
          <g key={g.name}>
            <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill="url(#km-region)" stroke="#5fd3ff" strokeOpacity=".25" />
            <text x={g.cx} y={g.cy - g.ry - 6} textAnchor="middle" fill="#bfe9ff" style={{ font: '10px var(--pixel)', letterSpacing: '.06em' }}>{g.name}</text>
          </g>
        ))}
        {nodes.map((n, i) => (
          <g key={i} className={n.state === 3 ? 'node-fresh' : undefined} style={{ animationDelay: `${(i % 7) * 0.3}s` }}>
            {n.state === 3 && <circle cx={n.x} cy={n.y} r="10" fill="url(#km-glow)" />}
            <circle cx={n.x} cy={n.y} r={n.state === 0 ? 2.4 : n.state === 3 ? 4 : 3.2} fill={color[n.state]} />
          </g>
        ))}
        <g transform="translate(24 300)" style={{ font: '11px var(--font)' }} fill="#d9f2ff">
          {['Fresh', 'Warm', 'Fading', 'Cold'].map((t, i) => (
            <g key={t} transform={`translate(${i * 84} 0)`}>
              <circle cx="6" cy="0" r={i === 0 ? 4 : 3.2} fill={color[3 - i]} />
              <text x="16" y="4">{t}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

function MnemeDiagram() {
  const parts: Array<[string, string, number, number]> = [
    ['Scanner', 'git pull, diff vault → DB', 250, 40],
    ['Review DB', 'SQLite: items, cards, log', 250, 110],
    ['Scheduler', 'awareness + FSRS recall', 250, 180],
    ['REST API', 'FastAPI: /today /map /review', 470, 75],
    ['Web game', 'streaks, XP, the map', 470, 145],
    ['LLM broker', 'drafts flashcards', 470, 215],
  ];
  return (
    <div className="diagram">
      <svg viewBox="0 0 760 280" role="img" aria-label="Mneme reads the wiki repository, stores review state in SQLite, schedules reviews and serves a web game and an API for the Hermes agent.">
        <defs>
          <linearGradient id="d-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect className="d-zone" x="16" y="40" width="170" height="200" rx="8" />
        <text className="d-pixel" x="30" y="62">LLM WIKI</text>
        <text className="d-mono" x="30" y="78">git repo · read-only</text>
        {['Concept notes', 'index.md', 'log.md'].map((t, i) => (
          <g key={t}>
            <rect className="d-box" x="30" y={92 + i * 46} width="142" height="36" rx="6" />
            <text className="d-title" x="101" y={115 + i * 46} textAnchor="middle">{t}</text>
          </g>
        ))}
        <rect className="d-zone" x="230" y="20" width="460" height="246" rx="10" />
        <text className="d-pixel" x="676" y="40" textAnchor="end">MNEME SERVICE</text>
        {parts.map(([t, s, x, y]) => (
          <g key={t}>
            <rect className="d-box" x={x} y={y} width="196" height="50" rx="7" />
            <rect className="d-gloss" x={x + 1} y={y + 1} width="194" height="20" rx="6" />
            <text className="d-title" x={x + 14} y={y + 22}>{t}</text>
            <text className="d-mono" x={x + 14} y={y + 39}>{s}</text>
          </g>
        ))}
        <path className="d-line aqua d-flowing" d="M186 140 C 214 140, 214 65, 250 65" />
        <path className="d-line" d="M348 90 V 110" />
        <path className="d-line" d="M348 160 V 180" />
        <path className="d-line" d="M446 135 C 458 135, 458 100, 470 100" />
        <path className="d-line" d="M568 125 V 145" />
        <path className="d-line violet" d="M568 195 V 215" />
        <rect className="d-box" x="706" y="96" width="46" height="70" rx="8" />
        <text className="d-mono" x="729" y="128" textAnchor="middle">Hermes</text>
        <text className="d-mono" x="729" y="142" textAnchor="middle">token</text>
        <path className="d-line leaf d-flowing" d="M666 100 C 690 100, 690 120, 706 120" />
      </svg>
    </div>
  );
}

// Example activity: 20 weeks × 7 days. 0 = no session, 4 = full session plus a speed round.
function activity() {
  const r = rng(42);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const label = ['no session', '1–3 notes', '4–6 notes', 'all 7 notes', 'all 7 + speed round'];
  const weeks: number[][] = [];
  const tips: string[][] = [];
  for (let w = 0; w < 20; w++) {
    const row: number[] = [];
    const tip: string[] = [];
    for (let d = 0; d < 7; d++) {
      const habit = Math.min(1, 0.45 + w * 0.03);
      const t = r();
      const v = t > habit ? 0 : t < habit * 0.25 ? 4 : t < habit * 0.7 ? 3 : t < habit * 0.88 ? 2 : 1;
      row.push(v);
      tip.push(`Week ${w + 1}, ${days[d]}: ${label[v]}`);
    }
    weeks.push(row);
    tips.push(tip);
  }
  return { weeks, tips };
}

export default function MnemePage() {
  const { weeks, tips } = activity();
  return (
    <>
      <ProjectHeader
        label="Project · Homelab · Learning"
        title="Mneme"
        lede="My wiki grows faster than I read it. Mneme turns rereading into a small daily game: seven notes a day, a streak, XP, and a map where untouched notes slowly fade."
        chips={['FastAPI', 'SQLite', 'FSRS', 'React', 'Hermes token']}
        status="Running on the homelab"
      />

      <Stats
        items={[
          ['7', 'notes a day, then you are done'],
          ['2', 'tracks: awareness and recall'],
          ['780', 'notes on the map'],
          ['0', 'edits to the wiki: read-only'],
        ]}
      />

      <Chapter n="01" title="Two different ways to forget">
        <Table
          head={['Gap', 'What it feels like', 'What Mneme does']}
          rows={[
            [<strong key="a">Awareness</strong>, '“I forgot I even saved that.”', 'Shows the note again. Recognition only: low effort, on by default.'],
            [<strong key="b">Retention</strong>, '“I read it, but I cannot explain it.”', 'Flashcards with spaced repetition. Opt-in, per note.'],
          ]}
        />
        <p>
          Every note starts in the awareness track. The few notes worth really knowing graduate to recall with one button,
          “Remember properly”. The LLM drafts two or three cards, I approve them, and they enter the recall schedule.
        </p>
      </Chapter>

      <Chapter n="02" title="Play today’s seven">
        <ReviewDeck />
      </Chapter>

      <Chapter n="03" title="The map">
        <p>
          The map answers “what is inside my wiki?” without a search box. Domains are regions and notes are dots. Reviewed
          notes glow. Untouched notes cool down over the weeks. Lighting a whole region back up is the collection game.
        </p>
        <Figure title="Knowledge map" caption="Each dot is a note. Brightness shows how recently I reviewed it.">
          <KnowledgeMap />
        </Figure>
      </Chapter>

      <Chapter n="04" title="How it works">
        <Figure title="Architecture" caption="Mneme never writes to the wiki. New notes join the queue automatically the next time it pulls the repo.">
          <MnemeDiagram />
        </Figure>
        <div className="grid-2">
          <Figure title="Awareness intervals" caption={<>Start at 2 days. “Knew it” multiplies by 2.5, “Vaguely” by 1.3, “Forgot” resets to 2. The cap is 180 days.</>}>
            <LineChart
              x={['1', '2', '3', '4', '5', '6', '7']}
              xLabel="Review"
              unit="d"
              label="Line chart of the next review interval after each answer"
              series={[
                { name: 'Always “Knew it”', values: [2, 5, 12.5, 31.3, 78.1, 180, 180] },
                { name: 'Always “Vaguely”', values: [2, 2.6, 3.4, 4.4, 5.7, 7.4, 9.7] },
              ]}
            />
          </Figure>
          <Code title="SCHEMA.SQL">{`review_item (
  vault_path, domain, title, summary,
  tier      -- aware | recall
  state     -- new | learning | fresh | fading
  interval, ease, last_reviewed, xp
)
card (
  item_id, front, back,
  kind      -- qa | cloze | mcq
  fsrs_state, source, approved
)
review_log (            -- append-only
  ref_id, ts, response, xp_delta
)
user_stats (
  streak, longest_streak, xp, level,
  per_domain_xp, streak_freezes
)`}</Code>
        </div>
      </Chapter>

      <Chapter n="05" title="Healthy gamification">
        <Figure title="Sessions over 20 weeks" caption="Example data. Each square is a day; darker means a bigger session.">
          <Heatmap weeks={weeks} tips={tips} label="Calendar heatmap of review sessions over 20 weeks" />
        </Figure>
        <ul>
          <li><strong>Finite and completable.</strong> Seven notes, then a small ceremony. No endless feed.</li>
          <li><strong>Forgiving streaks.</strong> A streak freeze covers a missed day, so one bad day does not end the habit.</li>
          <li><strong>No guilt counter.</strong> Overdue notes wait their turn. There is no red “148 overdue” badge.</li>
          <li><strong>Variable reward.</strong> Sometimes a long-forgotten “deep cut” comes back, with bonus XP.</li>
          <li><strong>Micro-games.</strong> Swipe to triage, match a summary to its note, or guess if two notes are linked.</li>
        </ul>
        <p>
          It is the reading half of the <Link href="/projects/llm-wiki">LLM-maintained wiki</Link>. Hermes can also ask
          for “today’s 7” and send them to me on Telegram.
        </p>
      </Chapter>

      <NextProject href="/projects/llm-wiki" title="LLM-maintained wiki" />
    </>
  );
}
