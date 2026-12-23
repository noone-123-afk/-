import type { Language, SubscaleScore } from '../types/platform';
import { getBandLabel } from '../utils/scoring';

interface RadarDatum {
  label: string;
  value: number | null;
}

export function ProfileRadarChart({
  data,
  size = 280,
}: {
  data: RadarDatum[];
  size?: number;
}) {
  if (data.length < 3) return null;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.31;
  const levels = [0.25, 0.5, 0.75, 1];

  const angleFor = (idx: number) =>
    (Math.PI * 2 * idx) / data.length - Math.PI / 2;

  const pointFor = (idx: number, ratio: number) => {
    const a = angleFor(idx);
    return {
      x: cx + Math.cos(a) * radius * ratio,
      y: cy + Math.sin(a) * radius * ratio,
    };
  };

  const hasAnyScore = data.some((d) => d.value !== null);
  const polygonPoints = data
    .map((d, i) => {
      const ratio = d.value !== null ? Math.max(0.08, d.value / 100) : 0.08;
      const p = pointFor(i, ratio);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const pad = Math.round(size * 0.24);
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${size + pad * 2} ${size + pad * 2}`}
      className="w-full max-w-[340px] h-auto mx-auto block"
      role="img"
      aria-label="Profile radar chart"
    >
      {levels.map((lvl) => (
        <polygon
          key={lvl}
          points={data
            .map((_, i) => {
              const p = pointFor(i, lvl);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ')}
          fill="none"
          stroke="#e4dfd6"
          strokeWidth={lvl === 1 ? 1.2 : 0.8}
        />
      ))}

      {data.map((_, i) => {
        const edge = pointFor(i, 1);
        return (
          <line
            key={`axis-${i}`}
            x1={cx}
            y1={cy}
            x2={edge.x}
            y2={edge.y}
            stroke="#e4dfd6"
            strokeWidth={0.8}
          />
        );
      })}

      {hasAnyScore && (
        <polygon
          points={polygonPoints}
          fill="rgba(29, 61, 107, 0.16)"
          stroke="#1d3d6b"
          strokeWidth={1.8}
        />
      )}

      {data.map((d, i) => {
        const ratio = d.value !== null ? Math.max(0.08, d.value / 100) : 0.08;
        const dot = pointFor(i, ratio);
        const labelPos = pointFor(i, 1.32);
        const display = d.value !== null ? `${d.value}%` : '—';
        return (
          <g key={`lbl-${i}`}>
            {d.value !== null && (
              <circle
                cx={dot.x}
                cy={dot.y}
                r={3.5}
                fill="#1d3d6b"
                stroke="#fbf9f5"
                strokeWidth={1.5}
              />
            )}
            <text
              x={labelPos.x}
              y={labelPos.y - 4}
              textAnchor="middle"
              fill="#181a1f"
              fontSize="10.5"
              fontWeight="600"
            >
              {d.label}
            </text>
            <text
              x={labelPos.x}
              y={labelPos.y + 10}
              textAnchor="middle"
              fill="#555b65"
              fontSize="9.5"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {display}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SubscaleBars({
  scores,
  lang,
}: {
  scores: SubscaleScore[];
  lang: Language;
}) {
  return (
    <div className="space-y-5">
      {scores.map((item) => {
        const val = item.score ?? 0;
        const barColor =
          item.band === 'high'
            ? 'bg-sage'
            : item.band === 'balanced'
              ? 'bg-lapis'
              : item.band === 'developing'
                ? 'bg-bronze'
                : 'bg-rule';
        const textTone =
          item.band === 'high'
            ? 'text-sage'
            : item.band === 'balanced'
              ? 'text-lapis'
              : item.band === 'developing'
                ? 'text-bronze'
                : 'text-ink-subtle';

        return (
          <div key={item.subscale.id} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-ink">
                {item.subscale.label[lang]}
              </span>
              <div className="flex items-center gap-2 text-xs tabular-nums">
                <span className={textTone}>{getBandLabel(item.band, lang)}</span>
                <span aria-hidden="true" className="text-rule-strong">·</span>
                <span className="font-semibold text-ink">
                  {item.score !== null ? `${item.score}%` : '—'}
                </span>
              </div>
            </div>
            <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                style={{ width: item.score !== null ? `${Math.max(4, val)}%` : '0%' }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
