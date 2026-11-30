import Link from 'next/link';
import { Fish } from '@/components/aero/AeroScene';

export default function NotFound() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', paddingTop: 36 }}>
      <section className="win" style={{ width: 'min(460px, 100%)' }}>
        <div className="win-bar">
          ERROR.EXE
          <span className="dots"><i /><i /><i /></span>
        </div>
        <div className="win-body" style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 18, alignItems: 'start' }}>
          <div className="fishbowl" aria-hidden="true">
            <div className="fish-mini"><Fish color="orange" /></div>
          </div>
          <div>
            <h2 style={{ marginBottom: 6 }}>This page swam away</h2>
            <p className="muted">Nothing lives at this address. It may have drifted off during the redesign.</p>
            <p className="mono faint" style={{ margin: '0 0 18px' }}>404 · blub</p>
            <div className="actions" style={{ justifyContent: 'flex-end' }}>
              <Link className="btn primary" href="/">Swim home</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
