"use client";

import { formatShortDay } from "@/lib/dates";
import type { DailyStat } from "@/lib/types";

interface TrafficChartProps {
  data: DailyStat[];
  rangeDays: 7 | 30;
  onChangeRange: (days: 7 | 30) => void;
  loading?: boolean;
}

export function TrafficChart({ data, rangeDays, onChangeRange, loading }: TrafficChartProps) {
  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.pageViews, d.downloads, d.uniqueVisitors))
  );

  const width = 760;
  const height = 220;
  const padX = 28;
  const padY = 20;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const toPoints = (selector: (d: DailyStat) => number) =>
    data
      .map((d, idx) => {
        const x = padX + (data.length <= 1 ? chartW / 2 : (idx / (data.length - 1)) * chartW);
        const y = padY + chartH - (selector(d) / maxVal) * chartH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  const labelStep = rangeDays === 7 ? 1 : 5;

  return (
    <section className="rounded-2xl border border-charcoal/10 bg-paper-elevated p-5 dark:border-paper/10 dark:bg-charcoal-elevated sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-charcoal dark:text-paper">Tren Traffic &amp; Unduhan APK</h2>
          <p className="text-xs text-charcoal/60 dark:text-paper/60">
            Agregasi harian dari koleksi <code className="font-mono">daily_stats</code> ({rangeDays} hari terakhir)
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl border border-charcoal/15 bg-paper p-1 text-xs font-semibold dark:border-paper/15 dark:bg-charcoal">
          {([7, 30] as const).map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => onChangeRange(days)}
              disabled={loading}
              className={`rounded-lg px-3 py-1 transition ${
                rangeDays === days
                  ? "bg-emerald-deep text-paper"
                  : "text-charcoal/70 hover:text-charcoal dark:text-paper/70 dark:hover:text-paper"
              }`}
            >
              {days} Hari
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        <span className="inline-flex items-center gap-1.5 text-charcoal/75 dark:text-paper/75">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-deep" /> Kunjungan Halaman
        </span>
        <span className="inline-flex items-center gap-1.5 text-charcoal/75 dark:text-paper/75">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Unduhan APK
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height + 24}`} className="h-56 w-full min-w-[540px]">
          {[0, 0.5, 1].map((ratio) => {
            const y = padY + chartH * (1 - ratio);
            const val = Math.round(maxVal * ratio);
            return (
              <g key={ratio}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity={0.1}
                  strokeDasharray="4 4"
                />
                <text x={4} y={y + 4} fontSize={10} fill="currentColor" opacity={0.55}>
                  {val}
                </text>
              </g>
            );
          })}

          {data.length > 0 && (
            <>
              <polyline
                fill="none"
                stroke="#1F6E58"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={toPoints((d) => d.pageViews)}
              />
              <polyline
                fill="none"
                stroke="#D4AF37"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={toPoints((d) => d.downloads)}
              />
            </>
          )}

          {data.map((d, idx) => {
            if (idx % labelStep !== 0 && idx !== data.length - 1) return null;
            const x = padX + (data.length <= 1 ? chartW / 2 : (idx / (data.length - 1)) * chartW);
            return (
              <text
                key={d.date}
                x={x}
                y={height + 16}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                opacity={0.6}
              >
                {formatShortDay(d.date)}
              </text>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
