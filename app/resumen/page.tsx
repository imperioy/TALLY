'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFinance, Transaction } from '@/app/context/FinanceContext';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDisplayDate,
} from '@/lib/financeUtils';
import {
  PeriodGranularity,
  computePeriodBars,
  computeMonthSummary,
  computeStrictPercentChange,
  computeUnifiedMonthComparison,
  computeAnnualCumulativeSeries,
} from '@/lib/summaryUtils';
import AnnualLineChart from '@/components/AnnualLineChart';
import MonthComparisonCard from '@/components/MonthComparisonCard';

export default function ResumenPage() {
  const { transactions, language, t } = useFinance();

  // Block 1 state: Day | Week | Month | Year
  const [granularity, setGranularity] = useState<PeriodGranularity>('month');

  // Block 3 state: Selected year & month (1..12)
  const [selectedYM, setSelectedYM] = useState<{ year: number; month: number }>(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });

  // Block 1: 4 comparative bars (Gasto vs Ingreso)
  const periodBars = useMemo(
    () => computePeriodBars(transactions, granularity, t),
    [transactions, granularity, t]
  );

  const maxPeriodValue = useMemo(() => {
    const max = Math.max(...periodBars.map((b) => Math.max(b.gasto, b.ingreso)), 0);
    return max > 0 ? max : 1;
  }, [periodBars]);

  // Block 2: Net Balance & Records (Highest Expense / Highest Income)
  const { netBalance, highestExpense, highestIncome } = useMemo(() => {
    let totalIncomes = 0;
    let totalExpenses = 0;
    let maxExp: Transaction | null = null;
    let maxInc: Transaction | null = null;

    for (const tx of transactions) {
      if (tx.tipo === 'ingreso') {
        totalIncomes += tx.importe;
        if (!maxInc || tx.importe > maxInc.importe) {
          maxInc = tx;
        }
      } else {
        totalExpenses += tx.importe;
        if (!maxExp || tx.importe > maxExp.importe) {
          maxExp = tx;
        }
      }
    }

    return {
      netBalance: Math.round((totalIncomes - totalExpenses) * 100) / 100,
      highestExpense: maxExp,
      highestIncome: maxInc,
    };
  }, [transactions]);

  // Block 3: Monthly comparison (Previous month vs Selected month)
  const prevYM = useMemo(() => {
    if (selectedYM.month === 1) {
      return { year: selectedYM.year - 1, month: 12 };
    }
    return { year: selectedYM.year, month: selectedYM.month - 1 };
  }, [selectedYM]);

  const prevMonthData = useMemo(
    () => computeMonthSummary(transactions, prevYM.year, prevYM.month, t),
    [transactions, prevYM, t]
  );

  const currMonthData = useMemo(
    () => computeMonthSummary(transactions, selectedYM.year, selectedYM.month, t),
    [transactions, selectedYM, t]
  );

  const expenseDeltaPct = useMemo(
    () => computeStrictPercentChange(currMonthData.gastos, prevMonthData.gastos),
    [currMonthData.gastos, prevMonthData.gastos]
  );

  const incomeDeltaPct = useMemo(
    () => computeStrictPercentChange(currMonthData.ingresos, prevMonthData.ingresos),
    [currMonthData.ingresos, prevMonthData.ingresos]
  );

  const unifiedSources = useMemo(
    () => computeUnifiedMonthComparison(prevMonthData, currMonthData),
    [prevMonthData, currMonthData]
  );

  const expenseSources = useMemo(
    () => unifiedSources.filter((r) => r.tipo === 'gasto'),
    [unifiedSources]
  );

  const incomeSources = useMemo(
    () => unifiedSources.filter((r) => r.tipo === 'ingreso'),
    [unifiedSources]
  );

  const prevShortLabel = `${t.summary.monthsShort[prevYM.month - 1]} ${prevYM.year}`;
  const currShortLabel = `${t.summary.monthsShort[selectedYM.month - 1]} ${selectedYM.year}`;

  const shiftMonth = (delta: number) => {
    setSelectedYM((prev) => {
      const d = new Date(prev.year, prev.month - 1 + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() + 1 };
    });
  };

  // Block 4: Current Year daily cumulative SVG series
  const activeYear = new Date().getFullYear();
  const annualSeries = useMemo(
    () => computeAnnualCumulativeSeries(transactions, activeYear),
    [transactions, activeYear]
  );

  const granularityOptions: { key: PeriodGranularity; label: string }[] = [
    { key: 'day', label: t.summary.day },
    { key: 'week', label: t.summary.week },
    { key: 'month', label: t.summary.month },
    { key: 'year', label: t.summary.year },
  ];

  const netColorClass =
    netBalance > 0
      ? 'text-emerald-600 dark:text-emerald-500'
      : netBalance < 0
      ? 'text-rose-600 dark:text-red-500'
      : 'text-slate-500 dark:text-zinc-500';

  return (
    <div className="space-y-6">
      {/* BLOQUE 1: Diagrama de 4 barras comparativas (Gasto vs. Ingreso) */}
      <section className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-4 sm:p-5 space-y-5">
        {/* Selector tipo píldora */}
        <div className="flex justify-center">
          <div className="inline-flex p-1 rounded-full bg-slate-100 dark:bg-[#1c202b] border border-slate-200 dark:border-white/10">
            {granularityOptions.map((opt) => {
              const active = granularity === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setGranularity(opt.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Columnas */}
        <div className="grid grid-cols-4 gap-3 pt-2">
          {periodBars.map((bar) => {
            const gastoPct =
              bar.gasto > 0 ? Math.max((bar.gasto / maxPeriodValue) * 100, 3) : 0;
            const ingresoPct =
              bar.ingreso > 0 ? Math.max((bar.ingreso / maxPeriodValue) * 100, 2) : 0;

            const barColor =
              bar.gasto < bar.ingreso
                ? '#10b981'
                : bar.gasto > bar.ingreso
                ? '#ef4444'
                : '#6b7280';

            return (
              <div
                key={bar.key}
                className="flex flex-col items-center gap-2"
                title={`${t.summary.expensesTooltip}: ${formatCurrency(bar.gasto, language)} | ${t.summary.incomesTooltip}: ${formatCurrency(bar.ingreso, language)}`}
              >
                {/* Importe del gasto arriba */}
                <span className="text-xs font-semibold tabular-nums text-slate-900 dark:text-white truncate max-w-full">
                  {formatCompactCurrency(bar.gasto, language)}
                </span>

                {/* Área de barra + línea horizontal de ingreso */}
                <div className="relative w-full h-36 flex items-end justify-center border-b border-slate-200 dark:border-white/10">
                  {/* Barra vertical (Gasto) */}
                  <div
                    className="w-8 sm:w-11 rounded-t-lg transition-all duration-300"
                    style={{
                      height: `${gastoPct}%`,
                      backgroundColor: barColor,
                    }}
                  />

                  {/* Línea horizontal marcada (Ingreso) */}
                  {(bar.ingreso > 0 || bar.gasto > 0) && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 w-11 sm:w-14 h-[3px] rounded-full bg-slate-900 dark:bg-white shadow-sm ring-1 ring-white/80 dark:ring-black/60 transition-all duration-300 pointer-events-none"
                      style={{
                        bottom: `calc(${ingresoPct}% - 1.5px)`,
                      }}
                    />
                  )}
                </div>

                {/* Etiqueta del periodo abajo */}
                <span className="text-[11px] font-medium text-slate-600 dark:text-zinc-400 text-center truncate max-w-full">
                  {bar.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* BLOQUE 2: Balance Neto Total y Récords */}
      <section className="space-y-3">
        <div className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-6 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            {t.summary.netBalanceTitle}
          </p>
          <p className={`mt-2 text-3xl sm:text-4xl font-extrabold tabular-nums ${netColorClass}`}>
            {netBalance > 0 ? '+' : ''}
            {formatCurrency(netBalance, language)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Izquierda: Mayor gasto registrado */}
          <div className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-4">
            <p className="text-xs font-medium text-slate-600 dark:text-zinc-400">
              {t.summary.highestExpense}
            </p>
            {highestExpense ? (
              <>
                <p className="mt-1.5 text-lg sm:text-xl font-bold tabular-nums text-rose-600 dark:text-red-500">
                  {formatCurrency(highestExpense.importe, language)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                  {formatDisplayDate(highestExpense.fecha, language, t)} · {highestExpense.fuente}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm font-medium text-slate-400 dark:text-zinc-500">
                {t.summary.noRecords}
              </p>
            )}
          </div>

          {/* Derecha: Mayor ingreso registrado */}
          <div className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-4">
            <p className="text-xs font-medium text-slate-600 dark:text-zinc-400">
              {t.summary.highestIncome}
            </p>
            {highestIncome ? (
              <>
                <p className="mt-1.5 text-lg sm:text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-500">
                  {formatCurrency(highestIncome.importe, language)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                  {formatDisplayDate(highestIncome.fecha, language, t)} · {highestIncome.fuente}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm font-medium text-slate-400 dark:text-zinc-500">
                {t.summary.noRecords}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* BLOQUE 3: Comparativa Mensual (Mes Anterior vs. Mes Actual Seleccionado) */}
      <section className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-4 sm:p-5 space-y-4">
        {/* Selector de mes estilo Arru: « Mes Año » */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            className="p-2 rounded-xl text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            aria-label={t.summary.prevMonthAria}
          >
            <ChevronLeft size={18} />
          </button>

          <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white min-w-[160px] text-center">
            « {currMonthData.label} »
          </span>

          <button
            type="button"
            onClick={() => shiftMonth(1)}
            className="p-2 rounded-xl text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            aria-label={t.summary.nextMonthAria}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dos bloques paralelos: Gastos (izquierda) e Ingresos (derecha) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <MonthComparisonCard
            tipo="gasto"
            title={t.summary.expenseRow}
            totalLabel={t.summary.totalLabel}
            prevLabel={prevShortLabel}
            currLabel={currShortLabel}
            prevTotal={prevMonthData.gastos}
            currTotal={currMonthData.gastos}
            totalDeltaPct={expenseDeltaPct}
            rows={expenseSources}
            language={language}
            emptyLabel={t.summary.noMovementsMonth}
          />

          <MonthComparisonCard
            tipo="ingreso"
            title={t.summary.incomeRow}
            totalLabel={t.summary.totalLabel}
            prevLabel={prevShortLabel}
            currLabel={currShortLabel}
            prevTotal={prevMonthData.ingresos}
            currTotal={currMonthData.ingresos}
            totalDeltaPct={incomeDeltaPct}
            rows={incomeSources}
            language={language}
            emptyLabel={t.summary.noMovementsMonth}
          />
        </div>
      </section>

      {/* BLOQUE 4: Gráfico Anual Acumulado / Diario (Sin Leyenda) */}
      <section className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-4 sm:p-5">
        <AnnualLineChart
          points={annualSeries.points}
          totalDaysInYear={annualSeries.totalDaysInYear}
          year={activeYear}
          language={language}
        />
      </section>
    </div>
  );
}
