import { Transaction, formatLocalISO, parseISODateParts } from './financeUtils';
import { TranslationDict } from './translations';

export type PeriodGranularity = 'day' | 'week' | 'month' | 'year';

export interface PeriodBarData {
  key: string;
  label: string;
  gasto: number;
  ingreso: number;
}

export interface MonthSourceBreakdown {
  fuente: string;
  tipo: 'ingreso' | 'gasto';
  total: number;
}

export interface MonthSummaryData {
  year: number;
  month: number; // 1..12
  label: string;
  ingresos: number;
  gastos: number;
  ahorro: number;
  sources: MonthSourceBreakdown[];
}

export interface DailyPoint {
  dayIndex: number; // 0-based index from Jan 1
  date: string; // YYYY-MM-DD
  gasto: number; // cumulative YTD expense
  ingreso: number; // cumulative YTD income
  neto: number; // cumulative YTD net (ingreso - gasto)
}

function getISOWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

function getWeekMonday(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export function computePeriodBars(
  transactions: Transaction[],
  granularity: PeriodGranularity,
  t: TranslationDict,
  now: Date = new Date()
): PeriodBarData[] {
  const buckets: { key: string; label: string; start: string; end: string }[] = [];

  if (granularity === 'day') {
    for (let offset = 3; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const iso = formatLocalISO(d);
      const shortMonth = t.summary.monthsShort[d.getMonth()] || '';
      buckets.push({
        key: iso,
        label: `${d.getDate()} ${shortMonth.toLowerCase()}`,
        start: iso,
        end: iso,
      });
    }
  } else if (granularity === 'week') {
    const currentMonday = getWeekMonday(now);
    for (let offset = 3; offset >= 0; offset--) {
      const start = new Date(
        currentMonday.getFullYear(),
        currentMonday.getMonth(),
        currentMonday.getDate() - offset * 7
      );
      const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
      const weekNum = getISOWeekNumber(start);
      buckets.push({
        key: `${formatLocalISO(start)}`,
        label: `${t.summary.weekPrefix} ${weekNum}`,
        start: formatLocalISO(start),
        end: formatLocalISO(end),
      });
    }
  } else if (granularity === 'month') {
    for (let offset = 3; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const ym = `${y}-${m}`;
      buckets.push({
        key: ym,
        label: ym,
        start: `${ym}-01`,
        end: `${ym}-31`,
      });
    }
  } else {
    for (let offset = 3; offset >= 0; offset--) {
      const y = now.getFullYear() - offset;
      const yStr = String(y);
      buckets.push({
        key: yStr,
        label: yStr,
        start: `${yStr}-01-01`,
        end: `${yStr}-12-31`,
      });
    }
  }

  return buckets.map((bucket) => {
    let gasto = 0;
    let ingreso = 0;
    for (const tx of transactions) {
      if (tx.fecha >= bucket.start && tx.fecha <= bucket.end) {
        if (tx.tipo === 'gasto') gasto += tx.importe;
        else ingreso += tx.importe;
      }
    }
    return {
      key: bucket.key,
      label: bucket.label,
      gasto: Math.round(gasto * 100) / 100,
      ingreso: Math.round(ingreso * 100) / 100,
    };
  });
}

export function computeMonthSummary(
  transactions: Transaction[],
  year: number,
  month: number, // 1..12
  t: TranslationDict
): MonthSummaryData {
  const ym = `${year}-${String(month).padStart(2, '0')}`;
  let ingresos = 0;
  let gastos = 0;
  const sourceMap = new Map<string, MonthSourceBreakdown>();

  for (const tx of transactions) {
    if (!tx.fecha.startsWith(ym)) continue;
    if (tx.tipo === 'ingreso') ingresos += tx.importe;
    else gastos += tx.importe;

    const mapKey = `${tx.tipo}::${tx.fuente.trim().toLowerCase()}`;
    const existing = sourceMap.get(mapKey);
    if (existing) {
      existing.total += tx.importe;
    } else {
      sourceMap.set(mapKey, {
        fuente: tx.fuente.trim(),
        tipo: tx.tipo,
        total: tx.importe,
      });
    }
  }

  const sources = Array.from(sourceMap.values())
    .map((s) => ({ ...s, total: Math.round(s.total * 100) / 100 }))
    .sort((a, b) => b.total - a.total);

  const monthName = t.summary.monthsFull[month - 1] || '';

  return {
    year,
    month,
    label: `${monthName} ${year}`,
    ingresos: Math.round(ingresos * 100) / 100,
    gastos: Math.round(gastos * 100) / 100,
    ahorro: Math.round((ingresos - gastos) * 100) / 100,
    sources,
  };
}

export interface MonthSourceComparisonRow {
  key: string;
  fuente: string;
  tipo: 'ingreso' | 'gasto';
  prevTotal: number;
  currTotal: number;
  combinedTotal: number;
  pctChange: number | null;
}

export function computeStrictPercentChange(current: number, previous: number): number | null {
  if (previous === 0 || current === previous) return null;
  return Math.round(((current - previous) / Math.abs(previous)) * 100);
}

export function computeUnifiedMonthComparison(
  prevMonth: MonthSummaryData,
  currMonth: MonthSummaryData
): MonthSourceComparisonRow[] {
  const map = new Map<
    string,
    { fuente: string; tipo: 'ingreso' | 'gasto'; prevTotal: number; currTotal: number }
  >();

  for (const s of prevMonth.sources) {
    const key = `${s.tipo}::${s.fuente.trim().toLowerCase()}`;
    map.set(key, {
      fuente: s.fuente,
      tipo: s.tipo,
      prevTotal: s.total,
      currTotal: 0,
    });
  }

  for (const s of currMonth.sources) {
    const key = `${s.tipo}::${s.fuente.trim().toLowerCase()}`;
    const existing = map.get(key);
    if (existing) {
      existing.currTotal = s.total;
      existing.fuente = s.fuente;
    } else {
      map.set(key, {
        fuente: s.fuente,
        tipo: s.tipo,
        prevTotal: 0,
        currTotal: s.total,
      });
    }
  }

  return Array.from(map.entries())
    .map(([key, entry]) => {
      const prevTotal = Math.round(entry.prevTotal * 100) / 100;
      const currTotal = Math.round(entry.currTotal * 100) / 100;
      const combinedTotal = Math.round((prevTotal + currTotal) * 100) / 100;
      return {
        key,
        fuente: entry.fuente,
        tipo: entry.tipo,
        prevTotal,
        currTotal,
        combinedTotal,
        pctChange: computeStrictPercentChange(currTotal, prevTotal),
      };
    })
    .sort((a, b) => b.combinedTotal - a.combinedTotal || b.currTotal - a.currTotal);
}

export function computePercentChange(current: number, previous: number): number | null {
  if (previous === 0 && current === 0) return null;
  if (previous === 0) return current > 0 ? 100 : -100;
  return Math.round(((current - previous) / Math.abs(previous)) * 100);
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function computeAnnualCumulativeSeries(
  transactions: Transaction[],
  year: number,
  now: Date = new Date()
): { points: DailyPoint[]; totalDaysInYear: number } {
  const totalDaysInYear = isLeapYear(year) ? 366 : 365;
  const yearPrefix = `${year}-`;

  // Aggregate daily deltas for the target year
  const dailyIncome = new Map<string, number>();
  const dailyExpense = new Map<string, number>();
  let latestTxDateInYear = `${year}-01-01`;

  for (const tx of transactions) {
    if (!tx.fecha.startsWith(yearPrefix)) continue;
    const parts = parseISODateParts(tx.fecha);
    if (!parts) continue;
    if (tx.fecha > latestTxDateInYear) {
      latestTxDateInYear = tx.fecha;
    }
    if (tx.tipo === 'ingreso') {
      dailyIncome.set(tx.fecha, (dailyIncome.get(tx.fecha) || 0) + tx.importe);
    } else {
      dailyExpense.set(tx.fecha, (dailyExpense.get(tx.fecha) || 0) + tx.importe);
    }
  }

  const todayISO = formatLocalISO(now);
  let endDateISO: string;
  if (now.getFullYear() === year) {
    endDateISO = latestTxDateInYear > todayISO ? latestTxDateInYear : todayISO;
  } else if (now.getFullYear() > year) {
    endDateISO = `${year}-12-31`;
  } else {
    endDateISO = latestTxDateInYear;
  }

  const points: DailyPoint[] = [];
  let cumGasto = 0;
  let cumIngreso = 0;

  for (let i = 0; i < totalDaysInYear; i++) {
    const d = new Date(year, 0, 1 + i);
    const iso = formatLocalISO(d);
    if (iso > endDateISO) break;

    cumGasto += dailyExpense.get(iso) || 0;
    cumIngreso += dailyIncome.get(iso) || 0;

    points.push({
      dayIndex: i,
      date: iso,
      gasto: Math.round(cumGasto * 100) / 100,
      ingreso: Math.round(cumIngreso * 100) / 100,
      neto: Math.round((cumIngreso - cumGasto) * 100) / 100,
    });
  }

  return { points, totalDaysInYear };
}
