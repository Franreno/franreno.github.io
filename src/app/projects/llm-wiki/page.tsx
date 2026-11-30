import type { Metadata } from 'next';
import Link from 'next/link';
import { Chapter, Code, Flow, NextProject, ProjectHeader, Stats } from '@/components/projects/Kit';
import { Figure, HBars, StackedBars } from '@/components/viz/Charts';

export const metadata: Metadata = {
  title: 'LLM-maintained wiki · Francisco Nogueira',
  description: 'A personal knowledge base that an AI agent ingests, cross-links, queries and lints.',
};

// Real numbers, counted from the vault and its Wiki/log.md on 2026-11-30.
const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const OPS = [
  { name: 'Ingest', values: [10, 4, 2, 21, 1, 6, 7, 7] },
  { name: 'Query', values: [6, 1, 0, 7, 4, 2, 19, 19] },
  { name: 'Update', values: [5, 1, 3, 7, 3, 6, 19, 9] },
  { name: 'Lint', values: [6, 1, 1, 0, 0, 0, 0, 1] },
];
const AREAS: Array<[string, number]> = [
  ['Work notebooks', 308],
  ['Concepts', 244],
  ['Source notes', 81],
  ['Class notes', 45],
  ['Homelab', 19],
  ['Data engineering', 18],
  ['Thesis', 13],
  ['Topic indexes', 12],
  ['Clippings', 11],
  ['Wiki system', 10],
  ['Papers', 7],
  ['Travels', 2],
];

function WikiDiagram() {
  const src = ['Articles & clips', 'Papers', 'Repos & reports'];
  const wiki = ['Concept notes', 'Topic indexes', 'Source notes'];
  return (
    <div className="diagram">
      <svg viewBox="0 0 760 300" role="img" aria-label="Sources flow through the AI agent into the wiki layer; I ask questions and get answers with citations.">
        <defs>
          <linearGradient id="d-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Sources */}
        <rect className="d-zone" x="20" y="24" width="180" height="236" rx="8" />
        <text className="d-pixel" x="34" y="46">SOURCES</text>
        <text className="d-mono" x="186" y="46" textAnchor="end">read-only</text>
        {src.map((t, i) => (
          <g key={t}>
            <rect className="d-box" x="36" y={64 + i * 60} width="148" height="44" rx="6" />
            <text className="d-title" x="110" y={91 + i * 60} textAnchor="middle">{t}</text>
          </g>
        ))}
        {/* Agent */}
        <rect className="d-box" x="270" y="64" width="210" height="128" rx="10" />
        <rect className="d-gloss" x="272" y="66" width="206" height="50" rx="8" />
        <text className="d-title" x="375" y="94" textAnchor="middle">AI agent</text>
        <text className="d-mono" x="375" y="112" textAnchor="middle">Claude Code + skills</text>
        {[
          ['ingest', 'var(--s1)'],
          ['query', 'var(--s2)'],
          ['lint', 'var(--s4)'],
        ].map(([t, c], i) => (
          <g key={t}>
            <rect x={286 + i * 62} y="140" width="54" height="26" rx="5" fill={c} />
            <text x={313 + i * 62} y="157" textAnchor="middle" fill="#fff" style={{ font: '600 12px var(--font)' }}>{t}</text>
          </g>
        ))}
        {/* Wiki layer */}
        <rect className="d-zone" x="550" y="24" width="190" height="236" rx="8" />
        <text className="d-pixel" x="564" y="46">WIKI LAYER</text>
        {wiki.map((t, i) => (
          <g key={t}>
            <rect className="d-box" x="566" y={64 + i * 60} width="158" height="44" rx="6" />
            <text className="d-title" x="645" y={91 + i * 60} textAnchor="middle">{t}</text>
          </g>
        ))}
        <text className="d-mono" x="645" y="250" textAnchor="middle">index.md · log.md</text>
        {/* Arrows */}
        {[86, 146, 206].map((y) => (
          <path key={`a${y}`} className="d-line aqua d-flowing" d={`M184 ${y} C 230 ${y}, 230 128, 270 128`} />
        ))}
        {[86, 146, 206].map((y) => (
          <path key={`b${y}`} className="d-line aqua d-flowing" d={`M480 128 C 520 128, 520 ${y}, 566 ${y}`} />
        ))}
        {/* Me */}
        <rect className="d-box" x="315" y="236" width="120" height="40" rx="20" />
        <text className="d-title" x="375" y="261" textAnchor="middle">Me</text>
        <path className="d-line leaf d-flowing" d="M360 236 V 192" />
        <path className="d-line leaf" d="M390 192 V 236" />
        <text className="d-mono" x="352" y="218" textAnchor="end">question</text>
        <text className="d-mono" x="398" y="218">answer + citations</text>
      </svg>
    </div>
  );
}

export default function LlmWikiPage() {
  return (
    <>
      <ProjectHeader
        label="Project · Personal tooling · 2026"
        title="An LLM-maintained wiki"
        lede="I collect sources. An AI agent reads them, writes the notes, links them and keeps everything tidy. When I ask a question, it answers from my own notes and cites them."
        chips={['Obsidian', 'Claude Code', 'Markdown', 'Git']}
        status="In daily use since April 2026"
      />

      <Stats
        items={[
          ['780', 'notes in the vault'],
          ['9,275', 'links between notes'],
          ['~12', 'links per note, on average'],
          ['178', 'logged operations in 8 months'],
        ]}
      />

      <Chapter n="01" title="The idea">
        <p>
          Most note systems fail the same way: you save things and never connect them. Here the work is split. I choose
          what goes in. The agent does the boring part: it reads each source, writes atomic notes, links them to what is
          already there and updates one master index.
        </p>
        <p>
          Raw sources are never edited. The agent owns the wiki layer. Two files hold the system together: an index with a
          one-line summary per page, and an append-only log of every operation.
        </p>
        <Figure title="Three layers and one loop" caption="Sources stay read-only. The agent writes the wiki layer. Questions come back with citations to real notes.">
          <WikiDiagram />
        </Figure>
      </Chapter>

      <Chapter n="02" title="Three commands">
        <Flow
          steps={[
            { title: '/wiki-ingest', text: 'Read a source, write or update concept pages, link them, add the source note, update the index and log.', tone: 'aqua' },
            { title: '/wiki-query', text: 'Answer only from the vault. Cite pages, show contradictions, and file the answer if it is a real synthesis.', tone: 'leaf' },
            { title: '/wiki-lint', text: 'Find broken links, orphans, empty pages and stale claims. Fix what is safe, list the rest.', tone: 'amber' },
          ]}
        />
        <p>
          Each command is a skill with a written procedure. The vault has its own schema file, and the schema wins over the
          defaults. So the same skills work on more than one vault.
        </p>
        <div className="grid-2">
          <Code title="CONCEPT_NOTE.MD">{`---
type: concept
tags: [xai, cnn]
status: active
confidence: high
sources: [Sources/grad-cam.md]
---
# Grad-CAM

Gradient-weighted Class Activation
Mapping. It generalises [[CAM]] to
any CNN by weighting the last
convolution layer with gradients.

## Connections
- [[CAM]] · [[LIME]] · [[SHAP]]`}</Code>
          <Code title="WIKI-QUERY">{`> /wiki-query How do Grad-CAM, LIME
  and SHAP differ?

Vault: ~/Documents/ZTK
Read: [[Explainability]], [[Grad-CAM]],
      [[LIME]], [[SHAP]]

Grad-CAM needs the model's insides:
it uses gradients [[Grad-CAM]].
LIME treats the model as a black box
and fits a local model [[LIME]].
SHAP gives each feature a fair share
of the output [[SHAP]].

Confidence: high · Logged ✓`}</Code>
        </div>
      </Chapter>

      <Chapter n="03" title="How it grew">
        <p>
          Every operation writes one line to the log, so the history is free. July was a reading sprint on audio models,
          mostly ingests. By October the wiki was big enough that I mostly asked it questions.
        </p>
        <Figure title="Operations per month, April to November 2026" caption={<>Counted from <code>Wiki/log.md</code> and its archive. Hover a month for the split.</>}>
          <StackedBars x={MONTHS} series={OPS} label="Stacked bar chart of wiki operations per month by type" />
        </Figure>
      </Chapter>

      <Chapter n="04" title="What is inside">
        <Figure title="Notes by area" caption="Markdown files per top-level folder, without tooling folders.">
          <HBars items={AREAS} unit="notes" label="Bar chart of notes per area" />
        </Figure>
      </Chapter>

      <Chapter n="05" title="Rules that keep it honest">
        <ul>
          <li><strong>Answer only from the vault.</strong> If the wiki does not cover it, the agent says so.</li>
          <li><strong>Cite everything</strong> with links to real pages, and give each page a confidence level.</li>
          <li><strong>Show contradictions.</strong> When two pages disagree, the answer says which and why.</li>
          <li><strong>Never edit sources.</strong> Corrections go into the wiki layer, with the reason.</li>
          <li><strong>Log every operation.</strong> The log is the history, the audit trail and the chart above.</li>
          <li><strong>Plain writing.</strong> Short sentences and one term per concept, so notes stay easy to reread.</li>
        </ul>
        <p>
          Reading it back is the other half of the problem. That is <Link href="/projects/mneme">Mneme</Link>.
        </p>
      </Chapter>

      <NextProject href="/projects/homelab" title="Homelab" />
    </>
  );
}
