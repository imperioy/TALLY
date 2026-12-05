'use client';

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from 'react';
import { translations, Language, TranslationDict } from '@/lib/translations';
import {
  Transaction,
  TransactionType,
  getTodayISO,
  parseISODateParts,
  sanitizeAmount,
  sanitizeTransaction,
} from '@/lib/financeUtils';

export type { Language, Transaction, TransactionType };

const STORAGE_KEY = 'Tally-data';
const EMERGENCY_BACKUP_KEY = 'Tally-emergency-backup';
const THEME_KEY = 'Tally-theme';
const LANG_KEY = 'Tally-lang';
const LEGACY_KEYS_TO_CLEAN = [
  'Cue-data',
  'Cue-lang',
  'Cue-theme',
  'Coda-data',
  'Coda-lang',
  'Coda-theme',
] as const;

export interface TallyStoragePayload {
  transactions: Transaction[];
  etiquetasIngresos: string[];
  etiquetasGastos: string[];
}

export interface EmergencyBackupPayload extends TallyStoragePayload {
  app: 'Tally';
  version: string;
  backupDate: string; // YYYY-MM-DD
}

interface TallyElectronBridge {
  saveEmergencyBackup?: (jsonString: string) => Promise<boolean>;
  loadEmergencyBackup?: () => Promise<string | null>;
}

declare global {
  interface Window {
    tallyElectron?: TallyElectronBridge;
  }
}

interface StoreState extends TallyStoragePayload {
  emergencyBackup: EmergencyBackupPayload | null;
  theme: 'light' | 'dark';
  language: Language;
  isLoaded: boolean;
}

const SERVER_SNAPSHOT: StoreState = {
  transactions: [],
  etiquetasIngresos: [],
  etiquetasGastos: [],
  emergencyBackup: null,
  theme: 'dark',
  language: 'es',
  isLoaded: false,
};

let clientSnapshot: StoreState | null = null;
const listeners = new Set<() => void>();

export function sanitizeTagList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }
  return result;
}

export function extractTagsFromTransactions(
  txs: Transaction[],
  tipo: TransactionType
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const tx of txs) {
    if (tx.tipo !== tipo) continue;
    const trimmed = tx.fuente.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }
  return result;
}

function appendTagIfMissing(list: string[], tag: string): string[] {
  const trimmed = tag.trim();
  if (!trimmed) return list;
  const exists = list.some((t) => t.toLowerCase() === trimmed.toLowerCase());
  if (exists) return list;
  return [...list, trimmed];
}

function parseEmergencyBackup(raw: unknown): EmergencyBackupPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const backupDateRaw = String(obj.backupDate ?? '').trim();
  if (!parseISODateParts(backupDateRaw)) return null;

  const rawTxs = Array.isArray(obj.transactions) ? obj.transactions : [];
  const transactions = rawTxs
    .map((item, idx) => sanitizeTransaction(item, idx))
    .filter((item): item is Transaction => item !== null);

  const etiquetasIngresos = Array.isArray(obj.etiquetasIngresos)
    ? sanitizeTagList(obj.etiquetasIngresos)
    : extractTagsFromTransactions(transactions, 'ingreso');

  const etiquetasGastos = Array.isArray(obj.etiquetasGastos)
    ? sanitizeTagList(obj.etiquetasGastos)
    : extractTagsFromTransactions(transactions, 'gasto');

  if (
    transactions.length === 0 &&
    etiquetasIngresos.length === 0 &&
    etiquetasGastos.length === 0
  ) {
    return null;
  }

  return {
    app: 'Tally',
    version: typeof obj.version === 'string' ? obj.version : '1.1.0',
    transactions,
    etiquetasIngresos,
    etiquetasGastos,
    backupDate: backupDateRaw,
  };
}

function maybeCreateMonthlyEmergencyBackup(
  transactions: Transaction[],
  etiquetasIngresos: string[],
  etiquetasGastos: string[],
  existingBackup: EmergencyBackupPayload | null
): { backup: EmergencyBackupPayload | null; createdNow: boolean } {
  const hasData =
    transactions.length > 0 ||
    etiquetasIngresos.length > 0 ||
    etiquetasGastos.length > 0;

  if (!hasData) {
    return { backup: existingBackup, createdNow: false };
  }

  const todayISO = getTodayISO();
  const currentMonth = todayISO.slice(0, 7); // YYYY-MM
  const isFirstOfMonth = todayISO.endsWith('-01');

  const existingDate = existingBackup?.backupDate ?? '';
  const existingMonth = existingDate.slice(0, 7);

  const shouldOverwrite =
    existingMonth !== currentMonth || (isFirstOfMonth && existingDate !== todayISO);

  if (!shouldOverwrite) {
    return { backup: existingBackup, createdNow: false };
  }

  const freshBackup: EmergencyBackupPayload = {
    app: 'Tally',
    version: '1.1.0',
    transactions,
    etiquetasIngresos,
    etiquetasGastos,
    backupDate: todayISO,
  };

  try {
    localStorage.setItem(EMERGENCY_BACKUP_KEY, JSON.stringify(freshBackup));
  } catch (e) {
    console.error('Error saving Tally-emergency-backup:', e);
  }

  return { backup: freshBackup, createdNow: true };
}

function readInitialClientState(): StoreState {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;

  let transactions: Transaction[] = [];
  let etiquetasIngresos: string[] = [];
  let etiquetasGastos: string[] = [];
  let emergencyBackup: EmergencyBackupPayload | null = null;
  let theme: 'light' | 'dark' = 'dark';
  let language: Language = 'es';

  try {
    for (const legacyKey of LEGACY_KEYS_TO_CLEAN) {
      if (localStorage.getItem(legacyKey) !== null) {
        localStorage.removeItem(legacyKey);
      }
    }

    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (Array.isArray(parsed)) {
        transactions = parsed
          .map((item, idx) => sanitizeTransaction(item, idx))
          .filter((item): item is Transaction => item !== null);
        etiquetasIngresos = extractTagsFromTransactions(transactions, 'ingreso');
        etiquetasGastos = extractTagsFromTransactions(transactions, 'gasto');
      } else if (parsed && typeof parsed === 'object') {
        const obj = parsed as Record<string, unknown>;
        const rawTxs = Array.isArray(obj.transactions) ? obj.transactions : [];
        transactions = rawTxs
          .map((item, idx) => sanitizeTransaction(item, idx))
          .filter((item): item is Transaction => item !== null);

        etiquetasIngresos = Array.isArray(obj.etiquetasIngresos)
          ? sanitizeTagList(obj.etiquetasIngresos)
          : extractTagsFromTransactions(transactions, 'ingreso');

        etiquetasGastos = Array.isArray(obj.etiquetasGastos)
          ? sanitizeTagList(obj.etiquetasGastos)
          : extractTagsFromTransactions(transactions, 'gasto');
      }
    }

    const savedEmergency = localStorage.getItem(EMERGENCY_BACKUP_KEY);
    if (savedEmergency) {
      emergencyBackup = parseEmergencyBackup(JSON.parse(savedEmergency));
    }

    const checked = maybeCreateMonthlyEmergencyBackup(
      transactions,
      etiquetasIngresos,
      etiquetasGastos,
      emergencyBackup
    );
    emergencyBackup = checked.backup;

    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme = savedTheme;
    }

    const savedLang = localStorage.getItem(LANG_KEY) as Language | null;
    if (savedLang && savedLang in translations) {
      language = savedLang;
    }
  } catch (e) {
    console.error('Error loading Tally-data:', e);
  }

  return {
    transactions,
    etiquetasIngresos,
    etiquetasGastos,
    emergencyBackup,
    theme,
    language,
    isLoaded: true,
  };
}

function getClientSnapshot(): StoreState {
  if (!clientSnapshot) {
    clientSnapshot = readInitialClientState();
  }
  return clientSnapshot;
}

function getServerSnapshot(): StoreState {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function persistPayload(state: StoreState) {
  const payload: TallyStoragePayload = {
    transactions: state.transactions,
    etiquetasIngresos: state.etiquetasIngresos,
    etiquetasGastos: state.etiquetasGastos,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    localStorage.setItem(THEME_KEY, state.theme);
    localStorage.setItem(LANG_KEY, state.language);
  } catch (e) {
    console.error('Error saving Tally-data:', e);
  }
}

function updateStore(updater: (prev: StoreState) => StoreState) {
  const current = getClientSnapshot();
  const next = updater(current);
  clientSnapshot = next;
  persistPayload(next);
  listeners.forEach((listener) => listener());
}

interface FinanceContextType {
  transactions: Transaction[];
  etiquetasIngresos: string[];
  etiquetasGastos: string[];
  emergencyBackup: EmergencyBackupPayload | null;
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  importData: (payload: TallyStoragePayload) => void;
  restoreEmergencyBackup: () => Promise<boolean>;
  addTransaction: (tx: Omit<Transaction, 'id'> & { id?: string }) => void;
  updateTransaction: (id: string, updated: Partial<Omit<Transaction, 'id'>>) => void;
  removeTransaction: (id: string) => void;
  getTagsForType: (tipo: TransactionType) => string[];
  addTag: (tipo: TransactionType, label: string) => string;
  removeTag: (tipo: TransactionType, label: string) => void;
  getUsedSources: (tipo: TransactionType) => string[];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  changeLanguage: (lang: Language) => void;
  t: TranslationDict;
  isLoaded: boolean;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  // Sync monthly emergency backup with Electron disk (if running in Electron)
  useEffect(() => {
    const bridge = typeof window !== 'undefined' ? window.tallyElectron : undefined;
    if (!bridge) return;

    if (state.emergencyBackup && bridge.saveEmergencyBackup) {
      bridge
        .saveEmergencyBackup(JSON.stringify(state.emergencyBackup, null, 2))
        .catch((err) => console.error('Electron emergency backup sync failed:', err));
      return;
    }

    if (!state.emergencyBackup && bridge.loadEmergencyBackup) {
      bridge
        .loadEmergencyBackup()
        .then((raw) => {
          if (!raw) return;
          const parsed = parseEmergencyBackup(JSON.parse(raw));
          if (!parsed) return;
          try {
            localStorage.setItem(EMERGENCY_BACKUP_KEY, JSON.stringify(parsed));
          } catch (e) {
            console.error(e);
          }
          updateStore((prev) => ({
            ...prev,
            emergencyBackup: parsed,
          }));
        })
        .catch((err) => console.error('Electron emergency backup load failed:', err));
    }
  }, [state.emergencyBackup]);

  const setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>> = useCallback(
    (action) => {
      updateStore((prev) => ({
        ...prev,
        transactions:
          typeof action === 'function' ? action(prev.transactions) : action,
      }));
    },
    []
  );

  const importData = useCallback((payload: TallyStoragePayload) => {
    updateStore((prev) => ({
      ...prev,
      transactions: payload.transactions,
      etiquetasIngresos: payload.etiquetasIngresos,
      etiquetasGastos: payload.etiquetasGastos,
    }));
  }, []);

  const restoreEmergencyBackup = useCallback(async (): Promise<boolean> => {
    let backupToRestore = getClientSnapshot().emergencyBackup;

    if (!backupToRestore) {
      try {
        const localRaw = localStorage.getItem(EMERGENCY_BACKUP_KEY);
        if (localRaw) {
          backupToRestore = parseEmergencyBackup(JSON.parse(localRaw));
        }
      } catch (e) {
        console.error(e);
      }
    }

    if (!backupToRestore && typeof window !== 'undefined' && window.tallyElectron?.loadEmergencyBackup) {
      try {
        const diskRaw = await window.tallyElectron.loadEmergencyBackup();
        if (diskRaw) {
          backupToRestore = parseEmergencyBackup(JSON.parse(diskRaw));
        }
      } catch (e) {
        console.error(e);
      }
    }

    if (!backupToRestore) return false;

    const restored = backupToRestore;
    updateStore((prev) => ({
      ...prev,
      transactions: restored.transactions,
      etiquetasIngresos: restored.etiquetasIngresos,
      etiquetasGastos: restored.etiquetasGastos,
      emergencyBackup: restored,
    }));

    return true;
  }, []);

  const addTransaction = useCallback((tx: Omit<Transaction, 'id'> & { id?: string }) => {
    const cleanSource = tx.fuente.trim();
    const newTx: Transaction = {
      id: tx.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tipo: tx.tipo,
      importe: sanitizeAmount(tx.importe),
      fuente: cleanSource,
      fecha: tx.fecha || getTodayISO(),
      ...(tx.descripcion?.trim() ? { descripcion: tx.descripcion.trim() } : {}),
    };
    updateStore((prev) => ({
      ...prev,
      transactions: [newTx, ...prev.transactions],
      etiquetasIngresos:
        tx.tipo === 'ingreso'
          ? appendTagIfMissing(prev.etiquetasIngresos, cleanSource)
          : prev.etiquetasIngresos,
      etiquetasGastos:
        tx.tipo === 'gasto'
          ? appendTagIfMissing(prev.etiquetasGastos, cleanSource)
          : prev.etiquetasGastos,
    }));
  }, []);

  const updateTransaction = useCallback(
    (id: string, updated: Partial<Omit<Transaction, 'id'>>) => {
      updateStore((prev) => {
        let targetTipo: TransactionType | null = null;
        let nextSource = '';
        const nextTransactions = prev.transactions.map((tx) => {
          if (tx.id !== id) return tx;
          targetTipo = tx.tipo;
          nextSource = updated.fuente !== undefined ? updated.fuente.trim() : tx.fuente;
          const nextDesc =
            updated.descripcion !== undefined
              ? updated.descripcion.trim() || undefined
              : tx.descripcion;
          return {
            ...tx,
            ...updated,
            importe:
              updated.importe !== undefined ? sanitizeAmount(updated.importe) : tx.importe,
            fuente: nextSource,
            descripcion: nextDesc,
          };
        });

        return {
          ...prev,
          transactions: nextTransactions,
          etiquetasIngresos:
            targetTipo === 'ingreso' && nextSource
              ? appendTagIfMissing(prev.etiquetasIngresos, nextSource)
              : prev.etiquetasIngresos,
          etiquetasGastos:
            targetTipo === 'gasto' && nextSource
              ? appendTagIfMissing(prev.etiquetasGastos, nextSource)
              : prev.etiquetasGastos,
        };
      });
    },
    []
  );

  const removeTransaction = useCallback((id: string) => {
    updateStore((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((tx) => tx.id !== id),
    }));
  }, []);

  const getTagsForType = useCallback(
    (tipo: TransactionType): string[] => {
      return tipo === 'ingreso' ? state.etiquetasIngresos : state.etiquetasGastos;
    },
    [state.etiquetasIngresos, state.etiquetasGastos]
  );

  const addTag = useCallback((tipo: TransactionType, label: string): string => {
    const trimmed = label.trim();
    if (!trimmed) return '';
    let canonical = trimmed;
    updateStore((prev) => {
      const currentList =
        tipo === 'ingreso' ? prev.etiquetasIngresos : prev.etiquetasGastos;
      const existing = currentList.find(
        (t) => t.toLowerCase() === trimmed.toLowerCase()
      );
      if (existing) {
        canonical = existing;
        return prev;
      }
      const nextList = [...currentList, trimmed];
      return tipo === 'ingreso'
        ? { ...prev, etiquetasIngresos: nextList }
        : { ...prev, etiquetasGastos: nextList };
    });
    return canonical;
  }, []);

  const removeTag = useCallback((tipo: TransactionType, label: string) => {
    const target = label.trim().toLowerCase();
    updateStore((prev) => {
      if (tipo === 'ingreso') {
        return {
          ...prev,
          etiquetasIngresos: prev.etiquetasIngresos.filter(
            (t) => t.toLowerCase() !== target
          ),
        };
      }
      return {
        ...prev,
        etiquetasGastos: prev.etiquetasGastos.filter(
          (t) => t.toLowerCase() !== target
        ),
      };
    });
  }, []);

  const getUsedSources = useCallback(
    (tipo: TransactionType): string[] => {
      const counts = new Map<string, { label: string; count: number; latestDate: string }>();
      for (const tx of state.transactions) {
        if (tx.tipo !== tipo) continue;
        const trimmed = tx.fuente.trim();
        if (!trimmed) continue;
        const key = trimmed.toLowerCase();
        const existing = counts.get(key);
        if (existing) {
          existing.count += 1;
          if (tx.fecha > existing.latestDate) {
            existing.latestDate = tx.fecha;
            existing.label = trimmed;
          }
        } else {
          counts.set(key, { label: trimmed, count: 1, latestDate: tx.fecha });
        }
      }
      return Array.from(counts.values())
        .sort((a, b) => b.count - a.count || b.latestDate.localeCompare(a.latestDate))
        .map((entry) => entry.label);
    },
    [state.transactions]
  );

  const toggleTheme = useCallback(() => {
    updateStore((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const changeLanguage = useCallback((lang: Language) => {
    updateStore((prev) => ({
      ...prev,
      language: lang,
    }));
  }, []);

  const t = translations[state.language] || translations.es;

  return (
    <FinanceContext.Provider
      value={{
        transactions: state.transactions,
        etiquetasIngresos: state.etiquetasIngresos,
        etiquetasGastos: state.etiquetasGastos,
        emergencyBackup: state.emergencyBackup,
        setTransactions,
        importData,
        restoreEmergencyBackup,
        addTransaction,
        updateTransaction,
        removeTransaction,
        getTagsForType,
        addTag,
        removeTag,
        getUsedSources,
        theme: state.theme,
        toggleTheme,
        language: state.language,
        changeLanguage,
        t,
        isLoaded: state.isLoaded,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
