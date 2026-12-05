'use client';

import { useState, useRef } from 'react';
import {
  Download,
  Upload,
  Moon,
  Globe,
  Heart,
  CheckCircle2,
  AlertCircle,
  HardDrive,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  X,
} from 'lucide-react';
import Link from 'next/link';
import {
  useFinance,
  Language,
  Transaction,
  sanitizeTagList,
  extractTagsFromTransactions,
} from '../context/FinanceContext';
import {
  getTodayISO,
  sanitizeTransaction,
  formatDisplayDate,
} from '@/lib/financeUtils';

export default function Ajustes() {
  const {
    transactions,
    etiquetasIngresos,
    etiquetasGastos,
    emergencyBackup,
    importData,
    restoreEmergencyBackup,
    theme,
    toggleTheme,
    language,
    changeLanguage,
    t,
  } = useFinance();
  const [status, setStatus] = useState<{ type: 'success' | 'error' | ''; msg: string }>({
    type: '',
    msg: '',
  });
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dict = t.settings;

  const formattedEmergencyDate = emergencyBackup
    ? formatDisplayDate(emergencyBackup.backupDate, language, t)
    : '';

  const handleRestoreEmergency = async () => {
    const ok = await restoreEmergencyBackup();
    setIsEmergencyModalOpen(false);
    if (ok) {
      setStatus({ type: 'success', msg: dict.emergencyRestoredSuccess });
      setTimeout(() => setStatus({ type: '', msg: '' }), 3500);
    } else {
      setStatus({ type: 'error', msg: dict.emergencyRestoreError });
      setTimeout(() => setStatus({ type: '', msg: '' }), 4000);
    }
  };

  const handleExport = () => {
    try {
      let txsToExport: Transaction[] = transactions;
      let incTagsToExport: string[] = etiquetasIngresos;
      let expTagsToExport: string[] = etiquetasGastos;

      const localData =
        typeof window !== 'undefined' ? localStorage.getItem('Tally-data') : null;
      if (localData) {
        const parsed = JSON.parse(localData);
        if (Array.isArray(parsed)) {
          txsToExport = parsed;
        } else if (parsed && typeof parsed === 'object') {
          if (Array.isArray(parsed.transactions)) txsToExport = parsed.transactions;
          if (Array.isArray(parsed.etiquetasIngresos)) {
            incTagsToExport = parsed.etiquetasIngresos;
          }
          if (Array.isArray(parsed.etiquetasGastos)) {
            expTagsToExport = parsed.etiquetasGastos;
          }
        }
      }

      const exportData = {
        app: 'Tally',
        version: '1.1.0',
        transactions: txsToExport,
        etiquetasIngresos: incTagsToExport,
        etiquetasGastos: expTagsToExport,
        exportDate: new Date().toISOString(),
      };

      const dataStr = JSON.stringify(exportData, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Tally-backup-${getTodayISO()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setStatus({ type: 'success', msg: dict.successExport });
      setTimeout(() => setStatus({ type: '', msg: '' }), 3000);
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', msg: dict.errorExport });
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        if (!text) throw new Error('Empty file');

        const importedData = JSON.parse(text);
        let rawList: unknown[] = [];
        let importedIncTags: string[] | null = null;
        let importedExpTags: string[] | null = null;

        if (Array.isArray(importedData)) {
          rawList = importedData;
        } else if (importedData && typeof importedData === 'object') {
          const obj = importedData as Record<string, unknown>;
          const candidate = obj.transactions || obj.data || obj.items;
          if (Array.isArray(candidate)) rawList = candidate;
          if (Array.isArray(obj.etiquetasIngresos)) {
            importedIncTags = sanitizeTagList(obj.etiquetasIngresos);
          }
          if (Array.isArray(obj.etiquetasGastos)) {
            importedExpTags = sanitizeTagList(obj.etiquetasGastos);
          }
        }

        const sanitizedItems = rawList
          .map((item, idx) => sanitizeTransaction(item, idx))
          .filter((item): item is Transaction => item !== null);

        const hasTags =
          (importedIncTags && importedIncTags.length > 0) ||
          (importedExpTags && importedExpTags.length > 0);

        if (sanitizedItems.length === 0 && !hasTags) {
          throw new Error('No valid transactions or tags found');
        }

        const finalIncTags =
          importedIncTags ?? extractTagsFromTransactions(sanitizedItems, 'ingreso');
        const finalExpTags =
          importedExpTags ?? extractTagsFromTransactions(sanitizedItems, 'gasto');

        importData({
          transactions: sanitizedItems,
          etiquetasIngresos: finalIncTags,
          etiquetasGastos: finalExpTags,
        });

        setStatus({ type: 'success', msg: dict.successImport });
        setTimeout(() => setStatus({ type: '', msg: '' }), 3500);
      } catch (error) {
        console.error(error);
        setStatus({ type: 'error', msg: dict.errorImport });
        setTimeout(() => setStatus({ type: '', msg: '' }), 4000);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 pb-8 transition-colors">
      <div className="flex items-center gap-3.5">
        <Link
          href="/"
          className="p-2.5 bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none text-slate-700 dark:text-zinc-200 rounded-xl hover:bg-slate-100 dark:hover:bg-[#1c202b] transition flex items-center justify-center"
        >
          <ArrowLeft size={19} />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {dict.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400">{dict.subtitle}</p>
        </div>
      </div>

      {status.msg && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium ${
            status.type === 'success'
              ? 'bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/30'
              : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/30'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 size={19} /> : <AlertCircle size={19} />}
          {status.msg}
        </div>
      )}

      <section className="bg-white dark:bg-[#14171f] rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none overflow-hidden transition-colors">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center gap-2 bg-slate-50/80 dark:bg-[#14171f]">
          <HardDrive size={17} className="text-sky-500" />
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
            {dict.dataSync}
          </h3>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-sm text-slate-600 dark:text-zinc-400">{dict.dataSyncDesc}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-2 bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20 border border-sky-500/30 p-3 rounded-xl transition font-medium text-sm cursor-pointer"
            >
              <Download size={18} /> {dict.exportJson}
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 dark:bg-[#1c202b] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-[#252a38] border border-slate-300 dark:border-white/10 p-3 rounded-xl transition font-medium text-sm cursor-pointer"
            >
              <Upload size={18} /> {dict.importJson}
            </button>
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              onChange={handleImport}
              className="hidden"
            />
          </div>

          <div className="pt-2 border-t border-slate-200/80 dark:border-white/10">
            <button
              type="button"
              disabled={!emergencyBackup}
              onClick={() => setIsEmergencyModalOpen(true)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition ${
                emergencyBackup
                  ? 'bg-amber-500/10 hover:bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300 cursor-pointer'
                  : 'bg-slate-100 dark:bg-[#1c202b] border-slate-200 dark:border-white/10 text-slate-400 dark:text-zinc-500 cursor-not-allowed opacity-75'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ShieldCheck
                  size={19}
                  className={
                    emergencyBackup
                      ? 'text-amber-600 dark:text-amber-400 shrink-0'
                      : 'text-slate-400 dark:text-zinc-500 shrink-0'
                  }
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{dict.emergencyBtn}</p>
                  <p
                    className={`text-xs truncate ${
                      emergencyBackup
                        ? 'text-amber-700/80 dark:text-amber-300/75'
                        : 'text-slate-400 dark:text-zinc-500'
                    }`}
                  >
                    {emergencyBackup
                      ? `${dict.emergencyLastDate} ${formattedEmergencyDate}`
                      : dict.emergencyUnavailable}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#14171f] rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none overflow-hidden transition-colors">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center gap-2 bg-slate-50/80 dark:bg-[#14171f]">
          <Moon size={17} className="text-sky-500" />
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
            {dict.personalization}
          </h3>
        </div>
        <div>
          <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-white/10">
            <p className="font-medium text-sm text-slate-900 dark:text-white">
              {dict.darkMode}
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dict.darkMode}
              className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
                theme === 'dark' ? 'bg-sky-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-xs ${
                  theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <Globe size={19} className="text-slate-500 dark:text-zinc-400" />
              <p className="font-medium text-sm text-slate-900 dark:text-white">
                {dict.language}
              </p>
            </div>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value as Language)}
              className="border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-[#1c202b] text-sm font-medium text-slate-900 dark:text-white py-2 px-3 rounded-xl outline-none cursor-pointer focus:ring-2 focus:ring-sky-500"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="pt">Português</option>
              <option value="de">Deutsch</option>
              <option value="it">Italiano</option>
            </select>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-sky-600 to-cyan-700 dark:from-sky-900/90 dark:to-[#14171f] border border-sky-500/20 rounded-2xl shadow-sm dark:shadow-none overflow-hidden text-white p-6 text-center">
        <Heart size={28} className="mx-auto mb-3 text-sky-200" />
        <h3 className="font-bold text-base mb-1.5">{dict.supportTitle}</h3>
        <p className="text-sm text-sky-100/90 mb-5 max-w-md mx-auto">
          {dict.supportDesc}
        </p>
        <a
          href="https://ko-fi.com/imperioy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-white text-sky-700 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-sky-50 transition w-full sm:w-auto"
        >
          <Heart size={16} className="fill-sky-700" /> {dict.donateBtn}
        </a>
      </section>

      <div className="text-center text-xs text-slate-400 dark:text-zinc-500 pt-2">
        Tally v1.1.0
      </div>

      {isEmergencyModalOpen && emergencyBackup && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setIsEmergencyModalOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {dict.emergencyModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEmergencyModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-200 dark:border-white/10 p-3.5 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-200">
                  {dict.emergencyWhatIsTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {dict.emergencyWhatIsDesc}
                </p>
              </div>

              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 flex items-start gap-2.5">
                <AlertTriangle
                  size={18}
                  className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                />
                <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
                  {dict.emergencyWarningDesc.replace('{date}', formattedEmergencyDate)}
                </p>
              </div>

              <div className="pt-1 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEmergencyModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
                >
                  {dict.emergencyCancel}
                </button>
                <button
                  type="button"
                  onClick={handleRestoreEmergency}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm shadow-amber-500/20 transition cursor-pointer"
                >
                  {dict.emergencyRestore}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
