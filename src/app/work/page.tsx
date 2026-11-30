import type { Metadata } from 'next';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Work · Francisco Nogueira',
  description: 'Software lead at blueOASIS on Hydrotwin; before that, data and backend engineering at Inductiva.',
};

export default function WorkPage() {
  return (
    <>
      <header style={{ maxWidth: '62ch' }}>
        <div className="label">Work</div>
        <h1>What I build</h1>
        <p className="lede">
          Data platforms that take messy real-world signals and make them reliable, fast to query and easy to run.
        </p>
      </header>

      <section className="section win">
        <div className="win-bar">
          NOW_PLAYING
          <span className="dots"><i /><i /><i /></span>
        </div>
        <div className="win-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'baseline', justifyContent: 'space-between' }}>
            <h2>blueOASIS · Hydrotwin</h2>
            <span className="mono faint">Software lead · 2026–now · Lisbon, Portugal</span>
          </div>
          <p className="muted" style={{ marginTop: 10, maxWidth: '70ch' }}>
            Hydrotwin is an end-to-end underwater acoustic monitoring system. Hydrophone units, drifting buoys and
            autonomous vessels record the sea; the platform ingests, stores, analyses and shows that data in real time.
          </p>
          <div className="grid-3" style={{ margin: '18px 0 20px' }}>
            <div className="stat"><b>Real time</b><span>sensor and audio data, from the sea to the dashboard</span></div>
            <div className="stat"><b>24/7</b><span>monitored, highly available services</span></div>
            <div className="stat"><b>Many regions</b><span>where the platform is deployed</span></div>
          </div>
          <div className="grid-2">
            <div>
              <h3>Data ingestion</h3>
              <ul className="bullets">
                <li>Real-time ingestion from hydrophones, buoys and autonomous vessels</li>
                <li>Queue-based pipelines with retries and replay, so no data is lost</li>
                <li>Live underwater audio, streamed and stored</li>
              </ul>
            </div>
            <div>
              <h3>High-availability backends</h3>
              <ul className="bullets">
                <li>APIs that serve time-series and acoustic data to dashboards and partners</li>
                <li>Health checks, alerting and tracing on every service</li>
                <li>Infrastructure handled with Terraform</li>
              </ul>
            </div>
          </div>
          <div className="chips" style={{ marginTop: 18 }}>
            {['Azure', 'PostgreSQL', 'NestJS', 'Python', 'Terraform', 'OpenTelemetry'].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section block">
        <div className="label">Before</div>
        <div className="rows">
          <div className="row">
            <div className="when">2023–2026</div>
            <div>
              <h3>Inductiva Research Labs</h3>
              <div className="muted">Data and backend engineer · Lisbon (remote)</div>
              <ul>
                <li>Production ETL with dbt, SQL and Python, with multi-layer caching</li>
                <li>REST data-serving layer for 10K+ daily queries</li>
                <li>Multi-tenant PostgreSQL across cloud providers; Stripe billing with tax compliance</li>
                <li>Scientific simulators packaged in Docker for HPC</li>
              </ul>
            </div>
          </div>
          <div className="row">
            <div className="when">2023–2025</div>
            <div>
              <h3>MSc Computer Engineering</h3>
              <div className="muted">
                Instituto Superior Técnico, Lisbon · double degree · thesis on multilingual visual grounding
              </div>
            </div>
          </div>
          <div className="row">
            <div className="when">2020–2025</div>
            <div>
              <h3>BSc Computer Engineering</h3>
              <div className="muted">Universidade de São Paulo, São Carlos</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section actions">
        <a className="btn primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </section>
    </>
  );
}
