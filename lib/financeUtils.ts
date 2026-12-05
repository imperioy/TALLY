import { Language, LOCALE_MAP, TranslationDict } from './translations';

export type TransactionType = 'ingreso' | 'gasto';

export interface Transaction {
  id: string;
  tipo: TransactionType;
  importe: number;
  fuente: string;
  fecha: string; // YYYY-MM-DD
  descripcion?: string;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISODateParts(dateStr: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year, month, day };
}

export function toLocalDate(dateStr: string): Date {
  const parts = parseISODateParts(dateStr);
  if (!parts) return new Date();
  return new Date(parts.year, parts.month - 1, parts.day);
}

export function formatLocalISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatCurrency(amount: number, lang: Language = 'es'): string {
  const locale = LOCALE_MAP[lang] || 'es-ES';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCompactCurrency(amount: number, lang: Language = 'es'): string {
  const locale = LOCALE_MAP[lang] || 'es-ES';
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDisplayDate(
  dateStr: string,
  lang: Language,
  t: TranslationDict
): string {
  const parts = parseISODateParts(dateStr);
  if (!parts) return dateStr;
  const monthName = t.summary.monthsFull[parts.month - 1] || '';

  if (lang === 'en') {
    return `${monthName} ${parts.day}, ${parts.year}`;
  }
  if (lang === 'de') {
    return `${parts.day}. ${monthName} ${parts.year}`;
  }
  return `${parts.day} ${monthName.toLowerCase()}, ${parts.year}`;
}

export function sanitizeAmount(value: unknown): number {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? Math.round(Math.max(0, value) * 100) / 100 : 0;
  }
  if (typeof value === 'string') {
    const normalized = value.replace(/\s+/g, '').replace(',', '.');
    const parsed = parseFloat(normalized);
    return Number.isFinite(parsed) ? Math.round(Math.max(0, parsed) * 100) / 100 : 0;
  }
  return 0;
}

export function sanitizeTransaction(raw: unknown, fallbackIndex = 0): Transaction | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const tipoRaw = String(obj.tipo ?? '').toLowerCase();
  const tipo: TransactionType = tipoRaw === 'ingreso' ? 'ingreso' : 'gasto';

  const importe = sanitizeAmount(obj.importe);
  const fuente = String(obj.fuente ?? '').trim();
  const fechaRaw = String(obj.fecha ?? '').trim();
  const fecha = parseISODateParts(fechaRaw) ? fechaRaw : getTodayISO();

  if (!fuente || importe <= 0) return null;

  const id = obj.id ? String(obj.id) : `${Date.now()}-${fallbackIndex}`;
  const descripcion =
    typeof obj.descripcion === 'string' && obj.descripcion.trim()
      ? obj.descripcion.trim()
      : undefined;

  return {
    id,
    tipo,
    importe,
    fuente,
    fecha,
    ...(descripcion ? { descripcion } : {}),
  };
}
