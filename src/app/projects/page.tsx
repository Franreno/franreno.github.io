'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects, type Category, type Project } from '@/lib/projects';
import { ProjectArt } from '@/components/projects/ProjectArt';

const filters: Array<'All' | Category> = ['All', 'Data', 'ML', 'Infra', 'Side'];

function ProjectBody({ p }: { p: Project }) {
  return (
    <>
      <ProjectArt art={p.art} />
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <div className="chips">
        {p.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
        {p.slug && <span className="chip read-more">Read →</span>}
      </div>
    </>
  );
}

function ProjectTile({ p }: { p: Project }) {
  const href = p.slug ? `/projects/${p.slug}` : p.href;
  if (href?.startsWith('http')) {
    return (
      <a className="tile proj" href={href} target="_blank" rel="noopener noreferrer">
        <ProjectBody p={p} />
      </a>
    );
  }
  if (href) {
    return (
      <Link className="tile proj" href={href}>
        <ProjectBody p={p} />
      </Link>
    );
  }
  return (
    <div className="tile proj">
      <ProjectBody p={p} />
    </div>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <header>
        <div className="label">Projects</div>
        <h1>Things I made</h1>
        <p className="lede">Work, research and side builds. The ones marked “Read” have a full write-up.</p>
        <div className="filter" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </header>

      <section className="section tiles auto">
        {shown.map((p) => (
          <ProjectTile key={p.title} p={p} />
        ))}
      </section>
    </>
  );
}
