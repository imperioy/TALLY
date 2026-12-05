'use client';

import { useState, useMemo } from 'react';
import { Plus, Search, X, FileText, Calendar } from 'lucide-react';
import { useFinance, Transaction, TransactionType } from '@/app/context/FinanceContext';
import { formatCurrency, formatDisplayDate } from '@/lib/financeUtils';
import TransactionModal from './TransactionModal';

interface TransactionListViewProps {
  tipo: TransactionType;
}

export default function TransactionListView({ tipo }: TransactionListViewProps) {
  const { transactions, getUsedSources, theme, language, t } = useFinance();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('');
  const [isDateFilterOpen, setIsDateFilterOpen] = useState(false);
  const [dateMode, setDateMode] = useState<'single' | 'range'>('single');
  const [singleDate, setSingleDate] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const isIncome = tipo === 'ingreso';
  const title = isIncome ? t.list.incomeTitle : t.list.expenseTitle;
  const usedSources = useMemo(() => getUsedSources(tipo), [getUsedSources, tipo]);

  const typeTransactions = useMemo(() => {
    return transactions
      .filter((tx) => tx.tipo === tipo)
      .sort((a, b) => {
        const dateCmp = b.fecha.localeCompare(a.fecha);
        if (dateCmp !== 0) return dateCmp;
        return b.id.localeCompare(a.id);
      });
  }, [transactions, tipo]);

  const hasDateFilter =
    dateMode === 'single' ? Boolean(singleDate) : Boolean(dateFrom || dateTo);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const effectiveFrom =
      dateMode === 'range' && dateFrom && dateTo && dateFrom > dateTo
        ? dateTo
        : dateFrom;
    const effectiveTo =
      dateMode === 'range' && dateFrom && dateTo && dateFrom > dateTo
        ? dateFrom
        : dateTo;

    return typeTransactions.filter((tx) => {
      if (selectedSource && tx.fuente.toLowerCase() !== selectedSource.toLowerCase()) {
        return false;
      }
      if (dateMode === 'single' && singleDate) {
        if (tx.fecha !== singleDate) return false;
      } else if (dateMode === 'range') {
        if (effectiveFrom && tx.fecha < effectiveFrom) return false;
        if (effectiveTo && tx.fecha > effectiveTo) return false;
      }
      if (q) {
        const matchSource = tx.fuente.toLowerCase().includes(q);
        const matchDesc = tx.descripcion?.toLowerCase().includes(q) ?? false;
        const matchDate = formatDisplayDate(tx.fecha, language, t).toLowerCase().includes(q);
        if (!matchSource && !matchDesc && !matchDate) return false;
      }
      return true;
    });
  }, [
    typeTransactions,
    selectedSource,
    dateMode,
    singleDate,
    dateFrom,
    dateTo,
    searchQuery,
    language,
    t,
  ]);

  const totalAmount = useMemo(() => {
    return filteredTransactions.reduce((sum, tx) => sum + tx.importe, 0);
  }, [filteredTransactions]);

  const handleOpenCreate = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const clearDateFilter = () => {
    setSingleDate('');
    setDateFrom('');
    setDateTo('');
  };

  const handleDateInputClick = (e: React.MouseEvent<HTMLInputElement>) => {
    try {
      if (typeof e.currentTarget.showPicker === 'function') {
        e.currentTarget.showPicker();
      }
    } catch {
      // Ignore if browser restricts showPicker
    }
  };

  const activeDateChipLabel = useMemo(() => {
    if (dateMode === 'single' && singleDate) {
      return formatDisplayDate(singleDate, language, t);
    }
    if (dateMode === 'range') {
      if (dateFrom && dateTo) {
        const [from, to] = dateFrom <= dateTo ? [dateFrom, dateTo] : [dateTo, dateFrom];
        return `${formatDisplayDate(from, language, t)} — ${formatDisplayDate(to, language, t)}`;
      }
      if (dateFrom) {
        return `${t.list.dateFrom}: ${formatDisplayDate(dateFrom, language, t)}`;
      }
      if (dateTo) {
        return `${t.list.dateTo}: ${formatDisplayDate(dateTo, language, t)}`;
      }
    }
    return '';
  }, [dateMode, singleDate, dateFrom, dateTo, language, t]);

  const hasActiveFilter = Boolean(searchQuery.trim() || selectedSource || hasDateFilter);

  const addButtonClass = isIncome
    ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20'
    : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20';

  const searchFocusClass = isIncome
    ? 'focus:ring-emerald-500/60'
    : 'focus:ring-rose-500/60';

  const activePillClass = isIncome ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white';

  const inactivePillHoverClass = isIncome
    ? 'hover:border-emerald-500/40'
    : 'hover:border-rose-500/40';

  const calendarBtnActiveClass = isIncome
    ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-500'
    : 'border-rose-500/60 bg-rose-500/10 text-rose-500';

  const activeDotClass = isIncome ? 'bg-emerald-500' : 'bg-rose-500';

  const activeChipClass = isIncome
    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
    : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30';

  return (
    <div className="space-y-5">
      {/* Cabecera estilo lista Arru */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h2>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-medium">
              {hasActiveFilter ? t.list.totalFiltered : t.list.totalAccumulated}:
            </span>
            <span
              className={`text-lg font-bold tabular-nums ${
                isIncome ? 'text-emerald-600 dark:text-emerald-500' : 'text-rose-600 dark:text-rose-500'
              }`}
            >
              {formatCurrency(totalAmount, language)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className={`inline-flex items-center gap-1.5 ${addButtonClass} text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition shrink-0 cursor-pointer`}
        >
          <Plus size={18} strokeWidth={2.4} />
          <span>{t.list.addBtn}</span>
        </button>
      </div>

      {/* Filtro rápido cuando hay registros */}
      {typeTransactions.length > 0 && (
        <div className="space-y-2.5">
          {/* Buscador + Botón compacto de calendario */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.list.searchPlaceholder}
                className={`w-full pl-9 pr-9 py-2 text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${searchFocusClass}`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsDateFilterOpen((prev) => !prev)}
              title={t.list.dateFilterLabel}
              aria-label={t.list.dateFilterLabel}
              className={`relative p-2.5 rounded-xl border transition shrink-0 cursor-pointer ${
                hasDateFilter || isDateFilterOpen
                  ? calendarBtnActiveClass
                  : 'bg-slate-100 dark:bg-[#1c202b] border-slate-300 dark:border-white/10 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Calendar size={18} />
              {hasDateFilter && (
                <span
                  className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${activeDotClass} ring-2 ring-slate-50 dark:ring-[#0a0c10]`}
                />
              )}
            </button>
          </div>

          {/* Panel compacto desplegable de filtro por fecha */}
          {isDateFilterOpen && (
            <div className="rounded-xl bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#1c202b] border border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setDateMode('single')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      dateMode === 'single'
                        ? activePillClass
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t.list.singleDay}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateMode('range')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                      dateMode === 'range'
                        ? activePillClass
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t.list.dateRange}
                  </button>
                </div>

                {hasDateFilter && (
                  <button
                    type="button"
                    onClick={clearDateFilter}
                    className="text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                  >
                    {t.list.clearDates}
                  </button>
                )}
              </div>

              {dateMode === 'single' ? (
                <input
                  type="date"
                  value={singleDate}
                  onChange={(e) => setSingleDate(e.target.value)}
                  onClick={handleDateInputClick}
                  style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                  className={`w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${searchFocusClass} cursor-pointer`}
                />
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-zinc-400 mb-1">
                      {t.list.dateFrom}
                    </label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      onClick={handleDateInputClick}
                      style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                      className={`w-full px-2.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${searchFocusClass} cursor-pointer`}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-zinc-400 mb-1">
                      {t.list.dateTo}
                    </label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      onClick={handleDateInputClick}
                      style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                      className={`w-full px-2.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${searchFocusClass} cursor-pointer`}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Chip de fecha/periodo activo para limpiar con un toque */}
          {activeDateChipLabel && (
            <div className="flex items-center">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${activeChipClass}`}
              >
                <Calendar size={12} />
                <span>{activeDateChipLabel}</span>
                <button
                  type="button"
                  onClick={clearDateFilter}
                  aria-label={t.list.clearDates}
                  className="ml-0.5 hover:opacity-75 transition cursor-pointer"
                >
                  <X size={13} />
                </button>
              </span>
            </div>
          )}

          {usedSources.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 tally-thin-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedSource('')}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  selectedSource === ''
                    ? activePillClass
                    : `bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-700 dark:text-zinc-300 ${inactivePillHoverClass}`
                }`}
              >
                {t.list.allSources}
              </button>
              {usedSources.map((src) => {
                const active = selectedSource.toLowerCase() === src.toLowerCase();
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelectedSource(active ? '' : src)}
                    className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                      active
                        ? activePillClass
                        : `bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-700 dark:text-zinc-300 ${inactivePillHoverClass}`
                    }`}
                  >
                    {src}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Lista cronológica */}
      {filteredTransactions.length === 0 ? (
        <div className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl p-10 text-center">
          <p className="font-semibold text-slate-900 dark:text-white">
            {hasActiveFilter
              ? t.list.emptyFilterTitle
              : isIncome
              ? t.list.emptyIncomeTitle
              : t.list.emptyExpenseTitle}
          </p>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            {hasActiveFilter
              ? t.list.emptyFilterDesc
              : isIncome
              ? t.list.emptyIncomeDesc
              : t.list.emptyExpenseDesc}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none rounded-2xl divide-y divide-slate-200/80 dark:divide-white/10 overflow-hidden">
          {filteredTransactions.map((tx) => (
            <button
              key={tx.id}
              type="button"
              onClick={() => handleOpenEdit(tx)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-slate-900 dark:text-white leading-snug">
                  {formatDisplayDate(tx.fecha, language, t)}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-[#1c202b] text-slate-700 dark:text-zinc-300 border border-slate-300/80 dark:border-white/10 truncate max-w-[200px]">
                    {tx.fuente}
                  </span>
                  {tx.descripcion && (
                    <FileText
                      size={13}
                      className="text-slate-400 dark:text-zinc-500 shrink-0"
                    />
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <span
                  className={`text-base font-bold tabular-nums ${
                    isIncome
                      ? 'text-emerald-600 dark:text-emerald-500'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {formatCurrency(tx.importe, language)}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {isModalOpen && (
        <TransactionModal
          key={editingTx?.id ?? 'new'}
          onClose={() => setIsModalOpen(false)}
          tipo={tipo}
          editingTransaction={editingTx}
        />
      )}
    </div>
  );
}
