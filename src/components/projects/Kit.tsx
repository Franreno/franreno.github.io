import Link from 'next/link';
import type { ReactNode } from 'react';

// Building blocks for project write-ups.

export function ProjectHeader({
  label,
  title,
  lede,
  chips,
  status,
  links = [],
}: {
  label: string;
  title: string;
  lede: string;
  chips: string[];
  status?: string;
  links?: Array<{ href: string; text: string }>;
}) {
  return (
    <header className="proj-head">
      <Link href="/projects" className="faint back">← All projects</Link>
      <div className="label" style={{ marginTop: 18 }}>{label}</div>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      <div className="chips" style={{ marginTop: 14 }}>
        {status && (
          <span className="chip"><span className="dot" />{status}</span>
        )}
        {chips.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>
      {links.length > 0 && (
        <div className="actions" style={{ marginTop: 16 }}>
          {links.map((l) => (
            <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">{l.text}</a>
          ))}
        </div>
      )}
    </header>
  );
}

export function Stats({ items }: { items: Array<[string, string]> }) {
  return (
    <section className="section grid-3 stats-4">
      {items.map(([big, small]) => (
        <div key={small} className="stat"><b>{big}</b><span>{small}</span></div>
      ))}
    </section>
  );
}

export function Chapter({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="section chapter">
      <div className="chapter-head">
        <span className="chapter-n">{n}</span>
        <h2>{title}</h2>
      </div>
      <div className="prose">{children}</div>
    </section>
  );
}

export type FlowStep = { title: string; text: string; tone?: 'aqua' | 'leaf' | 'violet' | 'amber' };

/** A left-to-right pipeline of glossy blocks. Wraps to a column on phones. */
export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flow">
      {steps.map((s, i) => (
        <li key={s.title} className={`flow-step ${s.tone ?? 'aqua'}`}>
          <span className="flow-n">{String(i + 1).padStart(2, '0')}</span>
          <b>{s.title}</b>
          <span>{s.text}</span>
        </li>
      ))}
    </ol>
  );
}

export function Code({ title, children }: { title: string; children: string }) {
  return (
    <div className="code win">
      <div className="win-bar">
        {title}
        <span className="dots"><i /><i /><i /></span>
      </div>
      <pre><code>{children}</code></pre>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NextProject({ href, title }: { href: string; title: string }) {
  return (
    <nav className="section grid-2">
      <Link className="tile" href="/projects" style={{ minHeight: 0 }}>
        <span className="faint">← Back</span>
        <h3 style={{ margin: 0 }}>All projects</h3>
      </Link>
      <Link className="tile" href={href} style={{ minHeight: 0, textAlign: 'right' }}>
        <span className="faint">Next →</span>
        <h3 style={{ margin: 0 }}>{title}</h3>
      </Link>
    </nav>
  );
}
