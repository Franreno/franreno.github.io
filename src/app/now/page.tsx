import type { Metadata } from 'next';
import Link from 'next/link';
import { AeroClock } from '@/components/aero/AeroClock';
import { WeatherLine } from '@/components/aero/SceneWeather';

export const metadata: Metadata = {
  title: 'Now · Francisco Nogueira',
  description: 'What I am doing this month.',
};

const UPDATED = '30 November 2026';

const NOW: Array<{ icon: string; tone: string; title: string; body: React.ReactNode }> = [
  {
    icon: '🌊',
    tone: 'aqua',
    title: 'Work',
    body: (
      <>
        Leading the software team behind <Link href="/work">Hydrotwin</Link> at blueOASIS. Most of my days go to data
        ingestion, highly available backends and making production quieter at night.
      </>
    ),
  },
  {
    icon: '📄',
    tone: 'leaf',
    title: 'Research',
    body: (
      <>
        Our paper on multilingual referring expressions is a poster at the CDEL workshop at ECCV 2026.{' '}
        <Link href="/research">Read about it</Link>, or play the little “find it” game.
      </>
    ),
  },
  {
    icon: '📚',
    tone: 'violet',
    title: 'Reading',
    body: 'Audio foundation models: Perch 2.0, BEATs, AST and CLAP, and how well frozen embeddings transfer to underwater sound.',
  },
  {
    icon: '🛠',
    tone: 'amber',
    title: 'Building',
    body: (
      <>
        <Link href="/projects/kairos">Kairos</Link> and <Link href="/projects/mneme">Mneme</Link> on the homelab, and this
        website (again). There are more secrets on it than you think.
      </>
    ),
  },
  {
    icon: '🖥',
    tone: 'aqua',
    title: 'Homelab',
    body: 'Next on the list: real backups, and alerts that reach me on Telegram instead of an inbox.',
  },
  {
    icon: '🙅',
    tone: 'leaf',
    title: 'Not doing',
    body: 'Bringing back the Matrix rain. It had a good run.',
  },
];

export default function NowPage() {
  return (
    <>
      <header style={{ maxWidth: '62ch' }}>
        <div className="label">Now</div>
        <h1>What I am doing now</h1>
        <p className="lede">A snapshot of this month. Updated {UPDATED}.</p>
      </header>

      <section className="section now-board">
        <div className="win now-gadgets">
          <div className="win-bar">
            SIDEBAR.EXE
            <span className="dots"><i /><i /><i /></span>
          </div>
          <div className="win-body now-gadget-body">
            <div className="now-clock">
              <AeroClock />
            </div>
            <div className="now-weather">
              <span className="label" style={{ margin: 0 }}>Lisbon right now</span>
              <span className="now-weather-line"><WeatherLine /></span>
              <span className="faint">Live from Open-Meteo. </span>
            </div>
          </div>
        </div>

        <div className="now-tiles">
          {NOW.map((n) => (
            <article key={n.title} className="tile now-tile">
              <span className={`icon ${n.tone}`}><span className="now-emoji" aria-hidden="true">{n.icon}</span></span>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="faint section">
        This is a <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">now page</a>. What I use
        every day is on <Link href="/uses">/uses</Link>.
      </p>
    </>
  );
}
