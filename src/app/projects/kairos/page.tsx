import type { Metadata } from 'next';
import { Chapter, Code, Flow, NextProject, ProjectHeader, Stats, Table } from '@/components/projects/Kit';
import { Figure, LineChart, StackedBars } from '@/components/viz/Charts';

export const metadata: Metadata = {
  title: 'Kairos · Francisco Nogueira',
  description: 'A self-hosted planner that reads tasks, calendar and notes, and sends a daily plan over Telegram.',
};

function KairosDiagram() {
  const sources: Array<[string, string]> = [
    ['Tasks', 'what work exists'],
    ['Calendar', 'when I have time'],
    ['Daily notes', 'what happened'],
    ['People registry', 'who, and how often'],
  ];
  return (
    <div className="diagram">
      <svg viewBox="0 0 760 300" role="img" aria-label="Four sources feed Hermes on the homelab; Hermes sends plans to Telegram and proposes notes back to the vault for approval.">
        <defs>
          <linearGradient id="d-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect className="d-zone" x="16" y="20" width="200" height="262" rx="8" />
        <text className="d-pixel" x="30" y="42">SOURCES · READ ONLY</text>
        {sources.map(([t, s], i) => (
          <g key={t}>
            <rect className="d-box" x="30" y={56 + i * 54} width="172" height="44" rx="6" />
            <text className="d-title" x="44" y={75 + i * 54}>{t}</text>
            <text className="d-mono" x="44" y={91 + i * 54}>{s}</text>
            <path className="d-line aqua d-flowing" d={`M202 ${78 + i * 54} C 250 ${78 + i * 54}, 250 150, 288 150`} />
          </g>
        ))}
        <rect className="d-zone" x="276" y="40" width="234" height="222" rx="10" />
        <text className="d-pixel" x="290" y="62">HOMELAB · HERMES AGENT</text>
        {['Retrieve', 'Extract', 'Reconcile', 'Snapshot', 'Plan'].map((t, i) => (
          <g key={t}>
            <rect className="d-box" x="300" y={74 + i * 36} width="186" height="28" rx="5" />
            <rect className="d-gloss" x="301" y={75 + i * 36} width="184" height="11" rx="4" />
            <text className="d-title" x="314" y={93 + i * 36}>{t}</text>
            <text className="d-mono" x="474" y={93 + i * 36} textAnchor="end">{i === 1 || i === 4 ? 'LLM' : 'code'}</text>
          </g>
        ))}
        {/* phone */}
        <rect className="d-box" x="600" y="34" width="132" height="200" rx="18" />
        <rect x="612" y="56" width="108" height="156" rx="6" fill="var(--panel-sunk)" />
        <rect x="622" y="66" width="80" height="22" rx="8" fill="var(--s1)" />
        <rect x="638" y="96" width="74" height="16" rx="8" className="d-box" />
        <rect x="622" y="120" width="88" height="40" rx="8" fill="var(--s1)" opacity=".85" />
        <rect x="652" y="168" width="60" height="16" rx="8" className="d-box" />
        <text className="d-pixel" x="666" y="226" textAnchor="middle">TELEGRAM</text>
        <path className="d-line leaf d-flowing" d="M510 130 C 556 130, 560 110, 600 110" />
        <text className="d-mono" x="555" y="100" textAnchor="middle">plans · briefs</text>
        <path className="d-line amber" d="M393 262 V 290 H 116 V 282" />
        <text className="d-mono" x="254" y="284" textAnchor="middle">proposed notes → hermes/inbox → my approval</text>
      </svg>
    </div>
  );
}

// A planned Tuesday, in half-hour slots from 09:00 to 18:00.
const DAY: Array<[string, string, number]> = [
  ['focus', 'Deep work: ingestion design', 3],
  ['meet', 'Stand-up', 1],
  ['focus', 'Review PRs', 2],
  ['lunch', 'Lunch', 2],
  ['meet', '1:1', 1],
  ['buffer', 'Buffer', 1],
  ['focus', 'Write RFC', 3],
  ['meet', 'Lead sync', 2],
  ['buffer', 'Buffer', 1],
  ['focus', 'Admin', 2],
];

const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];

export default function KairosPage() {
  return (
    <>
      <ProjectHeader
        label="Project · Homelab · AI agent"
        title="Kairos"
        lede="Kairos is Greek for “the right moment”. Every morning it reads my tasks, calendar and notes, and sends me a plan on Telegram. It reminds me which meetings to book and what to ask each person. It never writes anywhere without asking."
        chips={['Hermes agent', 'Python', 'Telegram', 'Microsoft Graph', 'ClickUp API']}
        status="Running on the homelab"
      />

      <Stats
        items={[
          ['08:30', 'daily plan, every working day'],
          ['5', 'stages, each writes its own file'],
          ['0', 'writes without my approval'],
          ['1', 'interface: a Telegram chat'],
        ]}
      />

      <Chapter n="01" title="The problem">
        <p>When I started to lead a team, my day split into too many places. Five things kept going wrong:</p>
        <ol>
          <li>I had no single view of what to work on today and this week.</li>
          <li>Promises made in meetings never reached the task list.</li>
          <li>1:1s and team syncs lapsed because nobody booked them.</li>
          <li>Questions for a person came up at random times, and I forgot them before we met.</li>
          <li>After six months, I could not remember what a team and I had agreed.</li>
        </ol>
      </Chapter>

      <Chapter n="02" title="How it works">
        <Figure title="Sources in, plans out" caption="Every source is read-only. The only way back into my notes is a proposal that I approve.">
          <KairosDiagram />
        </Figure>
        <Flow
          steps={[
            { title: 'Retrieve', text: 'Plain code pulls tasks, calendar, notes and the people registry.', tone: 'aqua' },
            { title: 'Extract', text: 'The LLM turns today’s notes into items. Every item cites its source line.', tone: 'violet' },
            { title: 'Reconcile', text: 'Items meet tasks: matched, unfiled or in conflict. Meeting cadences: ok, due, overdue.', tone: 'aqua' },
            { title: 'Snapshot', text: 'One JSON file with everything the planner may see. Nothing else.', tone: 'leaf' },
            { title: 'Plan', text: 'The LLM reasons over the snapshot only and writes the brief.', tone: 'violet' },
          ]}
        />
        <p>
          A bad plan has four possible causes: retrieval, extraction, reconciliation or planning. Each stage writes its own
          file, so when a plan is wrong I can open the files and see which stage failed.
        </p>
        <ul>
          <li><strong>Deterministic before LLM.</strong> Code collects the facts; the model only reasons over them.</li>
          <li><strong>One job per source.</strong> The task tracker is the only task list. Notes hold context, never tasks.</li>
          <li><strong>Teams are stable, people rotate.</strong> History belongs to the team, so a new lead inherits every open thread.</li>
        </ul>
      </Chapter>

      <Chapter n="03" title="A morning with Kairos">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="chat win">
            <div className="win-bar">
              <span className="chat-bot"><i />Hermes</span>
              <span className="dots"><i /><i /><i /></span>
            </div>
            <div className="win-body">
              <div className="msg me">/now<time>08:31</time></div>
              <div className="msg bot">
                <b>Top 3 today</b>
                <ul>
                  <li>Finish the ingestion design doc</li>
                  <li>Review two open PRs before 12:00</li>
                  <li>Draft the RFC for the alert rules</li>
                </ul>
                <b>Focus</b>
                09:00–10:30 · 11:00–12:00 · 14:00–15:30
                <b>Before the 13:00 1:1</b>
                <ul>
                  <li>Ask about the on-call handover</li>
                  <li>2 open asks from last week</li>
                </ul>
                <b>At risk</b>
                Release checklist has no owner.
                <time>08:31</time>
              </div>
              <div className="msg me">file 1, drop 2<time>08:33</time></div>
              <div className="msg bot">Done. One task to create, one item dropped. ✓<time>08:33</time></div>
            </div>
          </div>
          <div className="stack">
            <Figure title="The day it planned" caption="Half-hour slots from 09:00 to 18:00. Focus blocks are at least 60 minutes and the day keeps one hour of buffer.">
              <div className="dayplan">
                {DAY.map(([kind, label, span], i) => (
                  <span key={i} className={kind} style={{ gridColumn: `span ${span}` }} title={label}>
                    {span >= 2 ? label : ''}
                  </span>
                ))}
              </div>
              <div className="dayplan-hours">
                {['09', '10', '11', '12', '13', '14', '15', '16', '17'].map((h) => <span key={h}>{h}h</span>)}
              </div>
              <div className="viz-legend dayplan-legend">
                <span><i style={{ background: 'var(--s1)' }} />Focus</span>
                <span><i style={{ background: 'var(--s3)' }} />Meeting</span>
                <span><i style={{ background: 'var(--s2)' }} />Lunch</span>
                <span><i style={{ boxShadow: 'inset 0 0 0 1px var(--edge)' }} />Buffer</span>
              </div>
            </Figure>
            <Code title="PLANNER/CONFIG.YAML">{`working_hours: { start: "09:00", end: "18:00" }

planning:
  lunch: "12:00-13:00"
  minimum_focus_block: 60
  preferred_focus_block: 90
  max_focus_hours_per_day: 4
  daily_buffer_minutes: 60

priority_rules: { urgent: 100, high: 70, normal: 40, low: 20 }
preferences:
  deep_work: morning
  meeting_prep_minutes: 30`}</Code>
          </div>
        </div>
      </Chapter>

      <Chapter n="04" title="Talking to it">
        <Table
          head={['Command', 'What it does']}
          rows={[
            [<code key="a">/now</code>, 'Fresh data. What to focus on now and for the rest of today.'],
            [<code key="b">/week</code>, 'The next 7 days: priorities, focus time, risks and meetings to book.'],
            [<code key="c">/prep &lt;meeting&gt;</code>, 'A brief: last decisions, open threads, and my asks for that person or team.'],
            [<code key="d">/ask &lt;person&gt; &lt;text&gt;</code>, 'Queue a question for the next time I meet them.'],
            [<code key="e">/digest</code>, 'Extract commitments from today’s note now.'],
            [<code key="f">file 2, drop 3</code>, 'Triage commitments that are not in the task list yet.'],
          ]}
        />
        <Table
          head={['When', 'Scheduled job']}
          rows={[
            ['Monday 08:30', 'Weekly plan, plus meetings to book and stale asks'],
            ['Tue–Fri 08:30', 'Daily plan'],
            ['Daily 18:30', 'Digest, if I did not run it'],
            ['Friday 17:00', 'Team notes batch, sent for approval'],
            ['30 min before a meeting', 'Prep brief for that meeting'],
          ]}
        />
      </Chapter>

      <Chapter n="05" title="Did it help?">
        <p>
          I judge it with plain questions. Did a 1:1 lapse without a warning? Did I walk into a meeting without an ask I
          had recorded? The two charts track the measurable part.
        </p>
        <div className="grid-2">
          <Figure title="Focus hours per week" caption="Example weeks. Planned focus against focus I actually kept.">
            <LineChart
              x={WEEKS}
              xLabel="Week"
              unit="h"
              label="Line chart of planned and kept focus hours per week"
              series={[
                { name: 'Planned', values: [14, 15, 16, 16, 15, 17, 16, 17] },
                { name: 'Kept', values: [8, 10, 11, 12, 12, 14, 13, 15] },
              ]}
            />
          </Figure>
          <Figure title="Commitments from meetings" caption="Example weeks. Where each promise from a meeting ended up.">
            <StackedBars
              x={WEEKS}
              xLabel="Week"
              label="Stacked bars of meeting commitments per week by outcome"
              series={[
                { name: 'Already a task', values: [3, 4, 5, 6, 6, 7, 7, 8] },
                { name: 'Caught by Kairos', values: [6, 5, 4, 4, 3, 3, 2, 2] },
                { name: 'Dropped on purpose', values: [2, 1, 2, 1, 1, 2, 1, 1] },
              ]}
            />
          </Figure>
        </div>
      </Chapter>

      <Chapter n="06" title="Boundaries">
        <Table
          head={['Source', 'Read', 'Write']}
          rows={[
            ['Task tracker', 'Mine and my reports’ tasks', 'No'],
            ['Calendar', 'Yes', 'No: never creates or moves events'],
            ['Email and chat', 'No access', 'No'],
            ['Notes vault', 'Yes', 'Only through hermes/inbox, after approval'],
            ['Private notes on reports', 'Local folder only', 'Never synced, never in git'],
          ]}
        />
      </Chapter>

      <NextProject href="/projects/mneme" title="Mneme" />
    </>
  );
}
