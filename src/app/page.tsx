import Link from 'next/link';
import { GridIcon, LockIcon, MailIcon, SearchIcon, WavesIcon } from '@/components/Icons';
import { EMAIL, PGP_FINGERPRINT } from '@/lib/site';
import { AeroClock } from '@/components/aero/AeroClock';
import { CatAvatar } from '@/components/aero/CatAvatar';
import { WeatherLine } from '@/components/aero/SceneWeather';

{/*
  You found the source. Hello!
  Built with Next.js and a soft spot for Frutiger Aero.
  Say hi: work@franreno.com
*/}

const interests = [
  'Audio foundation models',
  'Time-series rollups',
  'OpenTelemetry',
  'Terraform on Azure',
  'Homelab: Proxmox + WireGuard',
];

export default function Home() {
  return (
    <>
      <section className="win">
        <div className="win-bar">
          HELLO.TXT
          <span className="dots"><i /><i /><i /></span>
        </div>
        <div className="win-body hero">
          <AeroClock />
          <CatAvatar />
          <div className="hero-text">
            <div className="chips" style={{ marginBottom: 12 }}>
              <span className="chip"><span className="dot" />Now: Software lead at blueOASIS</span>
              <span className="chip">Lisbon, Portugal<WeatherLine prefix="· " /></span>
            </div>
            <h1>Francisco Nogueira</h1>
            <p className="role">
              Software lead at blueOASIS. I lead the team that builds Hydrotwin, the data platform behind
              underwater acoustic monitoring: ingestion, backend, cloud infrastructure and the models on top.
            </p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${EMAIL}`}><MailIcon />Email me</a>
              <a className="btn" href="https://github.com/franreno" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href="https://linkedin.com/in/franreno" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="label">Start here</div>
        <div className="tiles">
          <Link className="tile wide" href="/work">
            <span className="arrow">→</span>
            <span className="icon aqua"><WavesIcon /></span>
            <h3>Now: Hydrotwin</h3>
            <p>
              An acoustic monitoring platform for the ocean. Hydrophones, buoys and vessels send data in;
              my team keeps it flowing, stored and searchable.
            </p>
          </Link>
          <Link className="tile" href="/research">
            <span className="arrow">→</span>
            <span className="icon leaf"><SearchIcon /></span>
            <h3>Research</h3>
            <p>Multilingual visual grounding in 10 languages. Poster at an ECCV 2026 workshop.</p>
          </Link>
          <Link className="tile" href="/projects">
            <span className="arrow">→</span>
            <span className="icon teal"><GridIcon /></span>
            <h3>Projects</h3>
            <p>Pipelines, platforms and side builds.</p>
          </Link>
          <a className="tile wide" href="/pgp.asc" download>
            <span className="arrow">↓</span>
            <span className="icon aqua"><LockIcon /></span>
            <h3>PGP key</h3>
            <p className="mono" style={{ fontSize: 12 }}>{PGP_FINGERPRINT}</p>
          </a>
          <div className="tile wide" style={{ justifyContent: 'flex-start' }}>
            <div className="label leaf" style={{ margin: 0 }}>Currently into</div>
            <div className="chips">
              {interests.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
            <p style={{ marginTop: 'auto' }}>Updated Nov 2026</p>
          </div>
        </div>
      </section>

      <section className="section block">
        <div className="label">Experience</div>
        <div className="rows">
          <div className="row">
            <div className="when">2026–now</div>
            <div>
              <h3>blueOASIS</h3>
              <div className="muted">Software lead · Hydrotwin</div>
            </div>
          </div>
          <div className="row">
            <div className="when">2023–2026</div>
            <div>
              <h3>Inductiva Research Labs</h3>
              <div className="muted">Data and backend engineer · Lisbon (remote)</div>
            </div>
          </div>
          <div className="row">
            <div className="when">2020–2025</div>
            <div>
              <h3>IST Lisbon + USP São Carlos</h3>
              <div className="muted">MSc + BSc Computer Engineering, double degree</div>
            </div>
          </div>
        </div>
        <p style={{ margin: '14px 0 0' }}><Link href="/work">Full history →</Link></p>
      </section>
    </>
  );
}
