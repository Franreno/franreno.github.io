'use client';

import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

// Small SVG/HTML chart kit for the project pages.
// Palette (validated, light + dark): --s1 aqua, --s2 leaf, --s3 violet, --s4 amber; --q1..--q4 sequential.
// Rules: one axis, thin marks, 4px rounded data-ends, 2px surface gaps, hover tooltips, table view.

export interface Series {
  name: string;
  values: number[];
}

const SERIES_VARS = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)'];
const fmt = (v: number) => (Number.isInteger(v) ? v.toLocaleString('en-GB') : v.toLocaleString('en-GB', { maximumFractionDigits: 1 }));

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function Legend({ series }: { series: Series[] }) {
  if (series.length < 2) return null;
  return (
    <div className="viz-legend">
      {series.map((s, i) => (
        <span key={s.name}>
          <i style={{ background: SERIES_VARS[i] }} />
          {s.name}
        </span>
      ))}
    </div>
  );
}

function DataTable({ x, series, unit, xLabel }: { x: string[]; series: Series[]; unit?: string; xLabel: string }) {
  return (
    <details className="viz-table">
      <summary>Show the data</summary>
      <div className="viz-table-scroll">
        <table>
          <thead>
            <tr>
              <th>{xLabel}</th>
              {series.map((s) => (
                <th key={s.name}>{s.name}{unit ? ` (${unit})` : ''}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {x.map((label, i) => (
              <tr key={label}>
                <td>{label}</td>
                {series.map((s) => (
                  <td key={s.name}>{fmt(s.values[i])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function Tooltip({ left, title, rows, total }: { left: number; title: string; rows: Array<[string, number, string]>; total?: number }) {
  return (
    <div className="viz-tip" style={{ left: `${left}%` }} role="status">
      <b>{title}</b>
      {rows.map(([name, v, color]) => (
        <div key={name}>
          <i style={{ background: color }} />
          <span>{name}</span>
          <em>{fmt(v)}</em>
        </div>
      ))}
      {total !== undefined && (
        <div className="viz-tip-total">
          <span>Total</span>
          <em>{fmt(total)}</em>
        </div>
      )}
    </div>
  );
}

const W = 640;
const H = 250;
const PAD = { l: 40, r: 10, t: 12, b: 28 };

function YGrid({ max, unit }: { max: number; unit?: string }) {
  const steps = 4;
  return (
    <g className="viz-grid">
      {Array.from({ length: steps + 1 }, (_, i) => {
        const v = (max * i) / steps;
        const y = PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
        return (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} />
            <text x={PAD.l - 8} y={y + 4} textAnchor="end">
              {fmt(v)}
              {i === steps && unit ? ` ${unit}` : ''}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function topRounded(x: number, y: number, w: number, h: number) {
  const r = Math.min(4, h, w / 2);
  return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`;
}

/** Stacked (or single) columns over a category axis. */
export function StackedBars({ x, series, unit, xLabel = 'Month', label }: { x: string[]; series: Series[]; unit?: string; xLabel?: string; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const totals = x.map((_, i) => series.reduce((a, s) => a + s.values[i], 0));
  const max = niceMax(Math.max(...totals));
  const band = (W - PAD.l - PAD.r) / x.length;
  const bw = Math.min(24, band * 0.5);
  const y = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);

  return (
    <div className="viz">
      <Legend series={series} />
      <div className="viz-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          <YGrid max={max} unit={unit} />
          {x.map((lab, i) => {
            const cx = PAD.l + band * i + band / 2;
            const nonZero = series.map((s, si) => [si, s.values[i]] as const).filter(([, v]) => v > 0);
            let acc = 0;
            return (
              <g key={lab} className={hover !== null && hover !== i ? 'viz-dim' : undefined}>
                {nonZero.map(([si, v], k) => {
                  const y1 = y(acc + v);
                  const y0 = y(acc);
                  const gap = acc > 0 ? 2 : 0;
                  const h = Math.max(0, y0 - y1 - gap);
                  acc += v;
                  const isTop = k === nonZero.length - 1;
                  return isTop ? (
                    <path key={si} d={topRounded(cx - bw / 2, y1, bw, h)} fill={SERIES_VARS[si]} />
                  ) : (
                    <rect key={si} x={cx - bw / 2} y={y1} width={bw} height={h} fill={SERIES_VARS[si]} />
                  );
                })}
                <text className="viz-x" x={cx} y={H - 8} textAnchor="middle">{lab}</text>
                <rect
                  className="viz-hit"
                  x={PAD.l + band * i}
                  y={PAD.t}
                  width={band}
                  height={H - PAD.t - PAD.b}
                  tabIndex={0}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                />
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <Tooltip
            left={((PAD.l + band * hover + band / 2) / W) * 100}
            title={x[hover]}
            rows={series.map((s, si) => [s.name, s.values[hover], SERIES_VARS[si]])}
            total={series.length > 1 ? totals[hover] : undefined}
          />
        )}
      </div>
      <DataTable x={x} series={series} unit={unit} xLabel={xLabel} />
    </div>
  );
}

/** Lines over an ordered axis, with crosshair hover. */
export function LineChart({ x, series, unit, xLabel = 'Step', label, area = false }: { x: string[]; series: Series[]; unit?: string; xLabel?: string; label: string; area?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = niceMax(Math.max(...series.flatMap((s) => s.values)));
  const step = (W - PAD.l - PAD.r - 16) / Math.max(1, x.length - 1);
  const px = (i: number) => PAD.l + 8 + step * i;
  const py = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
  const base = py(0);

  return (
    <div className="viz">
      <Legend series={series} />
      <div className="viz-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          <YGrid max={max} unit={unit} />
          {x.map((lab, i) => (
            <text key={lab} className="viz-x" x={px(i)} y={H - 8} textAnchor="middle">{lab}</text>
          ))}
          {hover !== null && <line className="viz-cross" x1={px(hover)} x2={px(hover)} y1={PAD.t} y2={base} />}
          {series.map((s, si) => {
            const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${px(i)} ${py(v)}`).join('');
            return (
              <g key={s.name}>
                {area && <path d={`${d}L${px(s.values.length - 1)} ${base}L${px(0)} ${base}Z`} fill={SERIES_VARS[si]} opacity=".1" />}
                <path d={d} fill="none" stroke={SERIES_VARS[si]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                <circle className="viz-dot" cx={px(s.values.length - 1)} cy={py(s.values[s.values.length - 1])} r="4" fill={SERIES_VARS[si]} />
                {hover !== null && <circle className="viz-dot" cx={px(hover)} cy={py(s.values[hover])} r="4.5" fill={SERIES_VARS[si]} />}
              </g>
            );
          })}
          {x.map((lab, i) => (
            <rect
              key={lab}
              className="viz-hit"
              x={px(i) - step / 2}
              y={PAD.t}
              width={step}
              height={base - PAD.t}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            />
          ))}
        </svg>
        {hover !== null && (
          <Tooltip
            left={(px(hover) / W) * 100}
            title={x[hover]}
            rows={series.map((s, si) => [s.name, s.values[hover], SERIES_VARS[si]])}
          />
        )}
      </div>
      <DataTable x={x} series={series} unit={unit} xLabel={xLabel} />
    </div>
  );
}

/** One series, horizontal bars, direct value labels. HTML so labels stay crisp at any width. */
export function HBars({ items, unit, label }: { items: Array<[string, number]>; unit?: string; label: string }) {
  const max = Math.max(...items.map(([, v]) => v));
  return (
    <div className="viz">
      <div className="hbars" role="img" aria-label={label}>
        {items.map(([name, v]) => (
          <div key={name} className="hbar" title={`${name}: ${fmt(v)}${unit ? ` ${unit}` : ''}`}>
            <span className="hbar-label">{name}</span>
            <span className="hbar-track">
              <span className="hbar-fill" style={{ width: `${(v / max) * 100}%` }} />
            </span>
            <span className="hbar-value">{fmt(v)}</span>
          </div>
        ))}
      </div>
      <DataTable x={items.map(([n]) => n)} series={[{ name: unit ?? 'Value', values: items.map(([, v]) => v) }]} xLabel="Item" />
    </div>
  );
}

/** Calendar heatmap: columns are weeks, rows are days. 0 = empty cell, 1-4 = sequential steps. */
export function Heatmap({ weeks, tips, label, legend = ['Less', 'More'] }: { weeks: number[][]; tips: string[][]; label: string; legend?: [string, string] }) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="viz">
      <div className="heat" role="img" aria-label={label} style={{ '--weeks': weeks.length } as CSSProperties}>
        {weeks.map((days, w) =>
          days.map((v, d) => (
            <span
              key={`${w}-${d}`}
              className={`heat-cell q${v}`}
              style={{ gridColumn: w + 1, gridRow: d + 1 }}
              onMouseEnter={() => setHover(tips[w][d])}
              onMouseLeave={() => setHover(null)}
              title={tips[w][d]}
            />
          )),
        )}
      </div>
      <div className="heat-foot">
        <span className="faint">{hover ?? 'Hover a day'}</span>
        <span className="heat-legend">
          {legend[0]}
          {[0, 1, 2, 3, 4].map((q) => (
            <i key={q} className={`heat-cell q${q}`} />
          ))}
          {legend[1]}
        </span>
      </div>
    </div>
  );
}

/** Figure frame: title, chart, caption. */
export function Figure({ title, caption, children }: { title: string; caption?: ReactNode; children: ReactNode }) {
  return (
    <figure className="figure block">
      <div className="figure-title">{title}</div>
      {children}
      {caption && <figcaption className="faint">{caption}</figcaption>}
    </figure>
  );
}

/** Two or three series side by side per category (2px gap between touching bars). */
export function GroupedBars({ x, series, unit, xLabel = 'Item', label, max: fixedMax }: { x: string[]; series: Series[]; unit?: string; xLabel?: string; label: string; max?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = fixedMax ?? niceMax(Math.max(...series.flatMap((s) => s.values)));
  const band = (W - PAD.l - PAD.r) / x.length;
  const bw = Math.min(16, (band * 0.7 - 2 * (series.length - 1)) / series.length);
  const group = bw * series.length + 2 * (series.length - 1);
  const y = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
  const base = y(0);

  return (
    <div className="viz">
      <Legend series={series} />
      <div className="viz-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          <YGrid max={max} unit={unit} />
          {x.map((lab, i) => {
            const start = PAD.l + band * i + (band - group) / 2;
            return (
              <g key={lab} className={hover !== null && hover !== i ? 'viz-dim' : undefined}>
                {series.map((s, si) => {
                  const v = s.values[i];
                  const top = y(v);
                  return <path key={s.name} d={topRounded(start + si * (bw + 2), top, bw, Math.max(0, base - top))} fill={SERIES_VARS[si]} />;
                })}
                <text className="viz-x" x={PAD.l + band * i + band / 2} y={H - 8} textAnchor="middle">{lab}</text>
                <rect
                  className="viz-hit"
                  x={PAD.l + band * i}
                  y={PAD.t}
                  width={band}
                  height={H - PAD.t - PAD.b}
                  tabIndex={0}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                />
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <Tooltip
            left={((PAD.l + band * hover + band / 2) / W) * 100}
            title={x[hover]}
            rows={series.map((s, si) => [s.name, s.values[hover], SERIES_VARS[si]])}
          />
        )}
      </div>
      <DataTable x={x} series={series} unit={unit} xLabel={xLabel} />
    </div>
  );
}

/** Rows × columns matrix with values printed in every cell; sequential 4-step ramp. */
export function Matrix({ rows, cols, values, label, steps = [0.4, 0.6, 0.8], format = (v: number) => v.toFixed(2) }: { rows: string[]; cols: string[]; values: number[][]; label: string; steps?: [number, number, number]; format?: (v: number) => string }) {
  const [hover, setHover] = useState<[number, number] | null>(null);
  const q = (v: number) => (v < steps[0] ? 1 : v < steps[1] ? 2 : v < steps[2] ? 3 : 4);
  return (
    <div className="viz">
      <div className="matrix-scroll">
        <table className="matrix" aria-label={label}>
          <thead>
            <tr>
              <th />
              {cols.map((c, j) => (
                <th key={c} scope="col" className={hover?.[1] === j ? 'on' : undefined}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r} className={i === 0 ? 'matrix-first' : undefined}>
                <th scope="row" className={hover?.[0] === i ? 'on' : undefined}>{r}</th>
                {values[i].map((v, j) => (
                  <td
                    key={j}
                    className={`q${q(v)}${hover && (hover[0] === i || hover[1] === j) ? ' cross' : ''}`}
                    onMouseEnter={() => setHover([i, j])}
                    onMouseLeave={() => setHover(null)}
                    title={`${r} · ${cols[j]}: ${format(v)}`}
                  >
                    {format(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="heat-foot">
        <span className="faint">{hover ? `${rows[hover[0]]} · ${cols[hover[1]]}: ${format(values[hover[0]][hover[1]])}` : 'Hover a cell'}</span>
        <span className="heat-legend">
          {`< ${steps[0]}`}
          {[1, 2, 3, 4].map((k) => <i key={k} className={`heat-cell q${k}`} />)}
          {`≥ ${steps[2]}`}
        </span>
      </div>
    </div>
  );
}
