'use client';

import { Language } from '@/lib/translations';
import { formatCompactCurrency } from '@/lib/financeUtils';
import { MonthSourceComparisonRow } from '@/lib/summaryUtils';

interface MonthComparisonCardProps {
  tipo: 'gasto' | 'ingreso';
  title: string;
  totalLabel: string;
  prevLabel: string;
  currLabel: string;
  prevTotal: number;
  currTotal: number;
  totalDeltaPct: number | null;
  rows: MonthSourceComparisonRow[];
  language: Language;
  emptyLabel: string;
}

function formatDelta(pct: number | null): string | null {
  if (pct === null) return null;
  return `${pct > 0 ? '+' : ''}${pct} %`;
}

function getDeltaColor(pct: number, isExpense: boolean): string {
  if (isExpense) {
    return pct < 0
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-rose-600 dark:text-rose-400';
  }
  return pct > 0
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-rose-600 dark:text-rose-400';
}

export default function MonthComparisonCard({
  tipo,
  title,
  totalLabel,
  prevLabel,
  currLabel,
  prevTotal,
  currTotal,
  totalDeltaPct,
  rows,
  language,
  emptyLabel,
}: MonthComparisonCardProps) {
  const isExpense = tipo === 'gasto';
  const amountColor = isExpense
    ? 'text-rose-600 dark:text-rose-500'
    : 'text-emerald-600 dark:text-emerald-500';
  const headerAccent = isExpense
    ? 'text-rose-600 dark:text-rose-500 border-rose-500/20'
    : 'text-emerald-600 dark:text-emerald-500 border-emerald-500/20';

  return (
    <div className="rounded-xl bg-slate-50 dark:bg-[#0a0c10]/60 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col">
      {/* Cabecera de la tarjeta + nombres de columnas */}
      <div
        className={`grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 px-3 py-2.5 border-b bg-slate-100 dark:bg-[#1c202b] items-center ${headerAccent}`}
      >
        <span className="text-xs font-extrabold uppercase tracking-wider truncate">
          {title}
        </span>
        <span className="text-right text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400 truncate">
          {prevLabel}
        </span>
        <span className="text-right text-[11px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400 truncate">
          {currLabel}
        </span>
      </div>

      {/* Fila fija de Total */}
      <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 px-3 py-2.5 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#14171f]/80 items-start text-xs">
        <span className="font-bold text-slate-900 dark:text-white">{totalLabel}</span>
        <span className={`text-right font-bold tabular-nums ${amountColor}`}>
          {formatCompactCurrency(prevTotal, language)}
        </span>
        <div className="text-right">
          <p className={`font-bold tabular-nums ${amountColor}`}>
            {formatCompactCurrency(currTotal, language)}
          </p>
          {totalDeltaPct !== null && (
            <p
              className={`text-[10px] font-semibold tabular-nums ${getDeltaColor(
                totalDeltaPct,
                isExpense
              )}`}
            >
              {formatDelta(totalDeltaPct)}
            </p>
          )}
        </div>
      </div>

      {/* Desglose scrollable de fuentes (4-5 visibles) */}
      <div className="max-h-56 overflow-y-auto tally-thin-scrollbar divide-y divide-slate-200/70 dark:divide-white/5">
        {rows.length === 0 ? (
          <p className="px-3 py-4 text-xs text-center text-slate-400 dark:text-zinc-500">
            {emptyLabel}
          </p>
        ) : (
          rows.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 px-3 py-2 items-start text-xs hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors"
            >
              <span className="font-medium text-slate-800 dark:text-zinc-200 truncate">
                {row.fuente}
              </span>

              <span
                className={`text-right font-medium tabular-nums ${
                  row.prevTotal === 0
                    ? 'text-slate-400 dark:text-zinc-600'
                    : amountColor
                }`}
              >
                {formatCompactCurrency(row.prevTotal, language)}
              </span>

              <div className="text-right">
                <p
                  className={`font-medium tabular-nums ${
                    row.currTotal === 0
                      ? 'text-slate-400 dark:text-zinc-600'
                      : amountColor
                  }`}
                >
                  {formatCompactCurrency(row.currTotal, language)}
                </p>
                {row.pctChange !== null && (
                  <p
                    className={`text-[10px] font-medium tabular-nums ${getDeltaColor(
                      row.pctChange,
                      isExpense
                    )}`}
                  >
                    {formatDelta(row.pctChange)}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
