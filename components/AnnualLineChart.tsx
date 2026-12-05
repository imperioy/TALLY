'use client';

import { useMemo, useState } from 'react';
import { Language } from '@/lib/translations';
import { formatCurrency, formatDisplayDate } from '@/lib/financeUtils';
import { DailyPoint, isLeapYear } from '@/lib/summaryUtils';
import { useFinance } from '@/app/context/FinanceContext';

interface AnnualLineChartProps {
  points: DailyPoint[];
  totalDaysInYear: number;
  year: number;
  language: Language;
}

export default function AnnualLineChart({
  points,
  totalDaysInYear,
  year,
  language,
}: AnnualLineChartProps) {
  const { t } = useFinance();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const width = 640;
  const height = 220;
  const padLeft = 14;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const { minVal, maxVal, zeroY, gastoPath, ingresoPath, monthTicks } =
    useMemo(() => {
      const minV = 0;
      let maxV = 0;
      for (const p of points) {
        maxV = Math.max(maxV, p.gasto, p.ingreso);
      }

      if (maxV === minV) {
        maxV = minV + 100;
      }
      // Small breathing room top
      const span = maxV - minV;
      const paddedMax = maxV + span * 0.08;
      const paddedMin = 0;
      const effectiveSpan = paddedMax - paddedMin || 1;

      const xForDay = (dayIndex: number) =>
        padLeft + (dayIndex / Math.max(totalDaysInYear - 1, 1)) * plotW;
      const yForVal = (val: number) =>
        padTop + ((paddedMax - val) / effectiveSpan) * plotH;

      const buildPath = (accessor: (p: DailyPoint) => number) => {
        if (points.length === 0) return '';
        return points
          .map((p, idx) => {
            const x = xForDay(p.dayIndex).toFixed(2);
            const y = yForVal(accessor(p)).toFixed(2);
            return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
          })
          .join(' ');
      };

      const monthDays = [
        31,
        isLeapYear(year) ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31,
      ];
      const ticks: { x: number; label: string }[] = [];
      let accDay = 0;
      for (let m = 0; m < 12; m++) {
        ticks.push({
          x: xForDay(accDay),
          label: t.summary.monthsShort[m] || '',
        });
        accDay += monthDays[m];
      }

      return {
        minVal: paddedMin,
        maxVal: paddedMax,
        zeroY: yForVal(0),
        gastoPath: buildPath((p) => p.gasto),
        ingresoPath: buildPath((p) => p.ingreso),
        monthTicks: ticks,
      };
    }, [points, totalDaysInYear, year, plotW, plotH, t]);

  const xForDay = (dayIndex: number) =>
    padLeft + (dayIndex / Math.max(totalDaysInYear - 1, 1)) * plotW;
  const yForVal = (val: number) => {
    const span = maxVal - minVal || 1;
    return padTop + ((maxVal - val) / span) * plotH;
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (points.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const clampedX = Math.max(padLeft, Math.min(padLeft + plotW, relX));
    const approxDay = Math.round(((clampedX - padLeft) / plotW) * (totalDaysInYear - 1));
    const clampedIdx = Math.max(0, Math.min(points.length - 1, approxDay));
    setHoverIndex(clampedIdx);
  };

  const activePoint = hoverIndex !== null ? points[hoverIndex] : null;
  const activeX = activePoint ? xForDay(activePoint.dayIndex) : 0;

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible touch-pan-y"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={() => setHoverIndex(null)}
      >
        {/* Subtle horizontal zero baseline */}
        <line
          x1={padLeft}
          x2={padLeft + plotW}
          y1={zeroY}
          y2={zeroY}
          stroke="currentColor"
          className="text-slate-200 dark:text-white/10"
          strokeWidth={1}
        />

        {/* Subtle vertical month markers */}
        {monthTicks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={tick.x}
              x2={tick.x}
              y1={padTop}
              y2={padTop + plotH}
              stroke="currentColor"
              className="text-slate-200/70 dark:text-white/5"
              strokeWidth={1}
              strokeDasharray="2 4"
            />
            <text
              x={tick.x + 2}
              y={height - 8}
              fontSize={10}
              fill="currentColor"
              className="text-slate-500 dark:text-zinc-400"
            >
              {tick.label}
            </text>
          </g>
        ))}

        {/* 2 continuous lines: Gastos (red), Ingresos (emerald) */}
        {gastoPath && (
          <path
            d={gastoPath}
            fill="none"
            stroke="#ef4444"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {ingresoPath && (
          <path
            d={ingresoPath}
            fill="none"
            stroke="#10b981"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Interactive inspection crosshair & dots */}
        {activePoint && (
          <g>
            <line
              x1={activeX}
              x2={activeX}
              y1={padTop}
              y2={padTop + plotH}
              stroke="currentColor"
              className="text-gray-400 dark:text-neutral-500"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <circle
              cx={activeX}
              cy={yForVal(activePoint.gasto)}
              r={3.5}
              fill="#ef4444"
              stroke="#09090b"
              strokeWidth={1.2}
            />
            <circle
              cx={activeX}
              cy={yForVal(activePoint.ingreso)}
              r={3.5}
              fill="#10b981"
              stroke="#09090b"
              strokeWidth={1.2}
            />
          </g>
        )}
      </svg>

      {/* Optional inspection tooltip only when hovering/touching */}
      {activePoint && (
        <div
          className="pointer-events-none absolute top-1 z-10 rounded-xl bg-white/95 dark:bg-[#1c202b]/95 border border-slate-200 dark:border-white/10 px-3 py-2 shadow-lg text-xs backdrop-blur-sm"
          style={{
            left: activeX > width * 0.55 ? '8px' : undefined,
            right: activeX <= width * 0.55 ? '8px' : undefined,
          }}
        >
          <p className="font-semibold text-slate-900 dark:text-white mb-1">
            {formatDisplayDate(activePoint.date, language, t)}
          </p>
          <div className="space-y-0.5 tabular-nums">
            <p className="text-emerald-600 dark:text-emerald-400 font-medium">
              {formatCurrency(activePoint.ingreso, language)}
            </p>
            <p className="text-rose-600 dark:text-red-400 font-medium">
              {formatCurrency(activePoint.gasto, language)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
