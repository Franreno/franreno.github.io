'use client';

import { useState } from 'react';

// A playable slice of Mneme: "Today's 7", with XP, combo and a finish ceremony.
// Card text is the real one-line summary from the wiki index.

const CARDS: Array<[string, string, string]> = [
  ['Software engineering', "Conway's Law", 'Organizations adopt architectures that copy their org structures.'],
  ['Space', 'Tsiolkovsky Rocket Equation', 'Δv, mass ratio, staging, exhaust velocity ceiling, gravity scaling, theoretical limits.'],
  ['Explainability', 'Grad-CAM', 'Gradient-weighted Class Activation Mapping: class-discriminative CNN heatmaps.'],
  ['Bioacoustics', 'Passive Acoustic Monitoring', 'Deployment paradigm; data deluge; on-device versus record-then-process.'],
  ['Statistics', 'Mantel Test', 'Permutation correlation between two distance matrices, and its known type-I inflation.'],
  ['Networking', 'WireGuard', 'Modern kernel-level VPN protocol: peer model, policy routing, configuration structure.'],
  ['Public health', 'Iodine and salt iodization', 'Thyroid biology and the cognitive effect of iodized salt.'],
];

type Answer = 'knew' | 'vague' | 'forgot';
const XP: Record<Answer, number> = { knew: 10, vague: 6, forgot: 3 };
const NEXT: Record<Answer, string> = { knew: 'again in 5 days', vague: 'again in 3 days', forgot: 'again in 2 days' };
const LEVEL_XP = 100;

export function ReviewDeck() {
  const [i, setI] = useState(0);
  const [xp, setXp] = useState(64);
  const [combo, setCombo] = useState(0);
  const [last, setLast] = useState<string | null>(null);

  const answer = (a: Answer) => {
    const nextCombo = a === 'knew' ? combo + 1 : 0;
    const bonus = nextCombo >= 3 ? 5 : 0;
    setXp((v) => v + XP[a] + bonus);
    setCombo(nextCombo);
    setLast(`${CARDS[i][1]}: ${NEXT[a]}${bonus ? ' · combo +5 XP' : ''}`);
    setI((n) => n + 1);
  };
  const restart = () => {
    setI(0);
    setCombo(0);
    setLast(null);
  };

  const done = i >= CARDS.length;
  const level = 3 + Math.floor(xp / LEVEL_XP);
  const pct = ((xp % LEVEL_XP) / LEVEL_XP) * 100;

  return (
    <div className="deck">
      <div>
        {done ? (
          <div className="card-face done-burst">
            <span className="card-domain">SESSION COMPLETE</span>
            <b>✦ 7 notes kept warm ✦</b>
            <p>Streak: 13 days. See you tomorrow.</p>
            <div className="card-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn" onClick={restart}>Play again</button>
            </div>
          </div>
        ) : (
          <div className="card-face" key={i}>
            <span className="card-domain">{CARDS[i][0].toUpperCase()} · {i + 1} / {CARDS.length}</span>
            <h3>{CARDS[i][1]}</h3>
            <p>{CARDS[i][2]}</p>
            <div className="card-actions">
              <button type="button" className="btn go" onClick={() => answer('knew')}>Knew it</button>
              <button type="button" className="btn warn" onClick={() => answer('vague')}>Vaguely</button>
              <button type="button" className="btn bad" onClick={() => answer('forgot')}>Forgot</button>
            </div>
          </div>
        )}
        <p className="faint" style={{ marginTop: 10 }} aria-live="polite">{last ?? 'Try it: these are real notes from my wiki.'}</p>
      </div>
      <div className="hud">
        <div className="stat"><b>🔥 {done ? 13 : 12}</b><span>day streak</span></div>
        <div className="stat">
          <b>Level {level}</b>
          <div className="xpbar" style={{ margin: '8px 0 4px' }}><span style={{ width: `${pct}%` }} /></div>
          <span>{xp % LEVEL_XP} / {LEVEL_XP} XP</span>
        </div>
        <div className="combo">{combo >= 2 ? `COMBO ×${combo}` : ''}</div>
      </div>
    </div>
  );
}
