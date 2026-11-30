import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectArt } from '@/components/projects/ProjectArt';

export const metadata: Metadata = {
  title: 'Uses · Francisco Nogueira',
  description: 'The hardware, software and workflows I use every day.',
};

const GROUPS: Array<{ title: string; tone: string; icon: string; items: Array<[string, string]> }> = [
  {
    title: 'Desk',
    tone: 'aqua',
    icon: '💻',
    items: [
      ['MacBook', 'Daily driver. Reaches the homelab from anywhere over Tailscale.'],
      ['VS Code', 'With Claude Code next to the editor for most changes.'],
      ['zsh', 'Plain zsh, a few aliases, no heroics.'],
    ],
  },
  {
    title: 'AI workflow',
    tone: 'violet',
    icon: '🤖',
    items: [
      ['Claude Code + custom skills', 'Small, written procedures for repeat jobs: ingest a source into the wiki, query it, lint it, draft a weekly report, plan a feature.'],
      ['Hermes', 'A self-hosted agent on the homelab. It talks to me on Telegram and runs Kairos.'],
      ['Rules over prompts', 'When an agent makes the same mistake twice, the fix becomes a lint rule or a check, not a longer prompt.'],
    ],
  },
  {
    title: 'Notes',
    tone: 'leaf',
    icon: '🗂',
    items: [
      ['Obsidian', 'The vault behind my LLM-maintained wiki: 780 notes and about 9,000 links.'],
      ['Plain writing', 'Short sentences, one term per idea. Future me is the main reader.'],
      ['Mneme', 'A daily game that brings old notes back before I forget them.'],
    ],
  },
  {
    title: 'Homelab',
    tone: 'amber',
    icon: '🗄',
    items: [
      ['Lenovo Legion · Proxmox', 'Intel i5, 32 GB of RAM, 500 GB SSD. A retired gaming laptop with a second career.'],
      ['Pi-hole · WireGuard · Tailscale', 'Local DNS, a VPN gateway and remote access.'],
      ['Uptime Kuma · PostgreSQL', 'Monitoring and one shared database for the small apps.'],
    ],
  },
  {
    title: 'Day job toolbox',
    tone: 'aqua',
    icon: '🧰',
    items: [
      ['Python · TypeScript · SQL', 'The three languages I write every week.'],
      ['PostgreSQL · Docker · Terraform', 'Data, packaging and infrastructure as code.'],
      ['Azure · OpenTelemetry · Prometheus', 'Where things run, and how I know they are running.'],
    ],
  },
  {
    title: 'This site',
    tone: 'leaf',
    icon: '🫧',
    items: [
      ['Next.js 16, static export', 'Plain files on GitHub Pages, behind Cloudflare.'],
      ['Hind · JetBrains Mono · Silkscreen', 'A Frutiger-like sans, a mono, and a pixel font for small labels.'],
      ['Open-Meteo', 'The live Lisbon weather in the sky. No trackers, no cookies.'],
    ],
  },
];

export default function UsesPage() {
  return (
    <>
      <header style={{ maxWidth: '62ch' }}>
        <div className="label">Uses</div>
        <h1>What I use</h1>
        <p className="lede">The hardware, software and habits behind my work. Hover the desk.</p>
      </header>

      <section className="section tile uses-hero" aria-hidden="true">
        <ProjectArt art="homelab" />
      </section>

      <section className="section uses-grid">
        {GROUPS.map((g) => (
          <article key={g.title} className="block uses-group">
            <div className="uses-head">
              <span className={`icon ${g.tone}`}><span className="now-emoji" aria-hidden="true">{g.icon}</span></span>
              <h2>{g.title}</h2>
            </div>
            <dl>
              {g.items.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <p className="faint section">
        See also: <Link href="/now">/now</Link> · <Link href="/projects/homelab">the homelab write-up</Link>
      </p>
    </>
  );
}
