'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { MouseEvent } from 'react';
import { MREC_EXAMPLES } from '@/lib/mrecExamples';

const CODE: Record<string, string> = {
  English: 'EN', Portuguese: 'PT', Spanish: 'ES', French: 'FR', Italian: 'IT',
  German: 'DE', Dutch: 'NL', Russian: 'RU', Chinese: 'ZH', Korean: 'KO',
};

type Mode = 'explore' | 'play';
type Guess = { x: number; y: number; hit: boolean } | null;

const TOLERANCE = 2; // percent of the image, so a click on the box edge still counts

// Explore: one image, one target, ten ways to say it.
// Find it: read the expression (maybe in a language you do not speak), click the object, see the answer.
export function MrecExplorer() {
  const [mode, setMode] = useState<Mode>('explore');
  const [ei, setEi] = useState(0);
  const [lang, setLang] = useState('English');
  const [guess, setGuess] = useState<Guess>(null);
  const [score, setScore] = useState({ hits: 0, tries: 0 });

  const ex = MREC_EXAMPLES[ei];
  const text = ex.expressions.find(([l]) => l === lang)?.[1] ?? ex.expressions[0][1];
  const [x, y, w, h] = ex.box;
  const showBox = mode === 'explore' || guess !== null;

  const pickRound = (exclude: number) => {
    const next = (exclude + 1 + Math.floor(Math.random() * (MREC_EXAMPLES.length - 1))) % MREC_EXAMPLES.length;
    const langs = MREC_EXAMPLES[next].expressions.map(([l]) => l).filter((l) => l !== 'English');
    setEi(next);
    setLang(langs[Math.floor(Math.random() * langs.length)] ?? 'English');
    setGuess(null);
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setGuess(null);
    if (m === 'play') pickRound(ei);
  };

  const onGuess = (e: MouseEvent<HTMLButtonElement>) => {
    if (guess) return;
    const r = e.currentTarget.getBoundingClientRect();
    // Keyboard "clicks" have no position: treat them as a guess at the centre.
    const gx = e.detail === 0 ? 50 : ((e.clientX - r.left) / r.width) * 100;
    const gy = e.detail === 0 ? 50 : ((e.clientY - r.top) / r.height) * 100;
    const hit = gx >= x - TOLERANCE && gx <= x + w + TOLERANCE && gy >= y - TOLERANCE && gy <= y + h + TOLERANCE;
    setGuess({ x: gx, y: gy, hit });
    setScore((s) => ({ hits: s.hits + (hit ? 1 : 0), tries: s.tries + 1 }));
  };

  // Keep the tag readable: inside the box when there is no room above, right-aligned near the right edge.
  const tagClass = `ex-tag${y < 9 ? ' inside' : ''}${x + w > 80 && w < 40 ? ' right' : ''}`;

  return (
    <div>
      <div className="ex-modes" role="tablist" aria-label="Mode">
        <button type="button" role="tab" aria-selected={mode === 'explore'} onClick={() => switchMode('explore')}>
          Explore
        </button>
        <button type="button" role="tab" aria-selected={mode === 'play'} onClick={() => switchMode('play')}>
          Find it · a small game
        </button>
        {mode === 'play' && (
          <span className="ex-score" aria-live="polite">
            Score <b>{score.hits}</b> / {score.tries}
          </span>
        )}
      </div>

      {mode === 'explore' && (
        <div className="filter ex-picker" role="group" aria-label="Pick a source dataset">
          {MREC_EXAMPLES.map((e, i) => (
            <button key={e.id} type="button" aria-pressed={i === ei} onClick={() => setEi(i)}>
              {e.dataset}
            </button>
          ))}
        </div>
      )}

      <div className="explorer">
        <div className={`ex-stage${mode === 'play' && !guess ? ' aiming' : ''}`}>
          <Image src={ex.image} alt={`${ex.dataset} sample image`} width={ex.w} height={ex.h} />
          {showBox && (
            <div
              key={`${ex.id}-${mode}-box`}
              className="ex-box"
              style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
            >
              <span className={tagClass}>{CODE[lang]} · target</span>
            </div>
          )}
          {guess && (
            <span className={`ex-pin ${guess.hit ? 'hit' : 'miss'}`} style={{ left: `${guess.x}%`, top: `${guess.y}%` }} aria-hidden="true" />
          )}
          {mode === 'play' && !guess && (
            <button type="button" className="ex-hit" onClick={onGuess} aria-label={`Click on: ${text}`} />
          )}
          {guess && (
            <div className={`ex-verdict ${guess.hit ? 'hit' : 'miss'}`} role="status">
              {guess.hit ? '✦ Found it!' : 'Not quite: the box shows where it is.'}
            </div>
          )}
        </div>

        <div>
          <div className="ex-said" aria-live="polite">
            <small>
              {mode === 'play' && !guess ? 'CLICK ON…' : `${lang.toUpperCase()} · ${ex.dataset.toUpperCase()}`}
            </small>
            “{text}”
          </div>

          {mode === 'play' ? (
            <div className="ex-play">
              {guess ? (
                <>
                  <p className="muted">
                    That was <b>{lang}</b>. In English: “{ex.expressions.find(([l]) => l === 'English')?.[1]}”
                  </p>
                  <div className="actions">
                    <button type="button" className="btn primary" onClick={() => pickRound(ei)}>Next image</button>
                  </div>
                </>
              ) : (
                <p className="muted">
                  Read the sentence, even if it is in a language you do not speak, and click the object it describes.
                  This is the task the model learns.
                </p>
              )}
              <p className="faint">
                Want to see the model do it on your own image?{' '}
                <a href="https://multilingual.franreno.com" target="_blank" rel="noopener noreferrer">Run the live demo →</a>
              </p>
            </div>
          ) : (
            <>
              <div className="ex-langs" role="group" aria-label="Language">
                {ex.expressions.map(([l]) => (
                  <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)} title={l}>
                    {CODE[l] ?? l}
                  </button>
                ))}
              </div>
              <ul className="ex-all">
                {ex.expressions.map(([l, t]) => (
                  <li key={l} className={l === lang ? 'on' : undefined}>
                    <b>{CODE[l] ?? l}</b>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
