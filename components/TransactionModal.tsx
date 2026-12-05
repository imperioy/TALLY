'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Trash2, ChevronDown, Check, Plus } from 'lucide-react';
import { useFinance, Transaction, TransactionType } from '@/app/context/FinanceContext';
import { getTodayISO, sanitizeAmount } from '@/lib/financeUtils';

interface TransactionModalProps {
  onClose: () => void;
  tipo: TransactionType;
  editingTransaction?: Transaction | null;
}

export default function TransactionModal({
  onClose,
  tipo,
  editingTransaction,
}: TransactionModalProps) {
  const {
    addTransaction,
    updateTransaction,
    removeTransaction,
    getTagsForType,
    addTag,
    removeTag,
    theme,
    t,
  } = useFinance();

  const [importeInput, setImporteInput] = useState(
    editingTransaction ? String(editingTransaction.importe) : ''
  );
  const [fuente, setFuente] = useState(editingTransaction ? editingTransaction.fuente : '');
  const [fecha, setFecha] = useState(
    editingTransaction ? editingTransaction.fecha : getTodayISO()
  );
  const [descripcion, setDescripcion] = useState(
    editingTransaction?.descripcion || ''
  );
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Interactive tag dropdown state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCreatingTag, setIsCreatingTag] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const newTagInputRef = useRef<HTMLInputElement>(null);

  const savedTags = getTagsForType(tipo);
  const isEditing = Boolean(editingTransaction);
  const isIncome = tipo === 'ingreso';

  // Dynamic theme classes per type (emerald for income, rose for expense)
  const focusRingClass = isIncome
    ? 'focus:ring-emerald-500'
    : 'focus:ring-rose-500';
  const activeBorderClass = isIncome
    ? 'border-emerald-500 ring-2 ring-emerald-500/40'
    : 'border-rose-500 ring-2 ring-rose-500/40';
  const selectedItemClass = isIncome
    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
    : 'bg-rose-500/15 text-rose-600 dark:text-rose-400';
  const accentTextClass = isIncome ? 'text-emerald-500' : 'text-rose-500';
  const primaryBtnClass = isIncome
    ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20'
    : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20';

  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
        setIsCreatingTag(false);
        setNewTagName('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  useEffect(() => {
    if (isCreatingTag) {
      newTagInputRef.current?.focus();
    }
  }, [isCreatingTag]);

  const title = isEditing
    ? isIncome
      ? t.modal.editIncomeTitle
      : t.modal.editExpenseTitle
    : isIncome
    ? t.modal.addIncomeTitle
    : t.modal.addExpenseTitle;

  const handleSelectTag = (tag: string) => {
    setFuente(tag);
    if (error) setError('');
    setIsDropdownOpen(false);
    setIsCreatingTag(false);
    setNewTagName('');
  };

  const handleCreateTag = () => {
    const trimmed = newTagName.trim();
    if (!trimmed) return;
    const saved = addTag(tipo, trimmed);
    setFuente(saved || trimmed);
    if (error) setError('');
    setNewTagName('');
    setIsCreatingTag(false);
    setIsDropdownOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = sanitizeAmount(importeInput);
    if (parsedAmount <= 0) {
      setError(t.modal.invalidAmount);
      return;
    }
    if (!fuente.trim()) {
      setError(t.modal.invalidSource);
      return;
    }

    if (isEditing && editingTransaction) {
      updateTransaction(editingTransaction.id, {
        importe: parsedAmount,
        fuente: fuente.trim(),
        fecha: fecha || getTodayISO(),
        descripcion: descripcion.trim() || undefined,
      });
    } else {
      addTransaction({
        tipo,
        importe: parsedAmount,
        fuente: fuente.trim(),
        fecha: fecha || getTodayISO(),
        descripcion: descripcion.trim() || undefined,
      });
    }

    onClose();
  };

  const handleDelete = () => {
    if (!editingTransaction) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    removeTransaction(editingTransaction.id);
    onClose();
  };

  const handleDateClick = (e: React.MouseEvent<HTMLInputElement>) => {
    try {
      if (typeof e.currentTarget.showPicker === 'function') {
        e.currentTarget.showPicker();
      }
    } catch {
      // Ignore if browser restricts showPicker
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white dark:bg-[#14171f] border border-slate-200 dark:border-white/10 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-white/10">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Importe */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">
              {t.modal.amountLabel}
            </label>
            <input
              type="text"
              inputMode="decimal"
              autoFocus={!isEditing}
              value={importeInput}
              onChange={(e) => {
                setImporteInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="0,00"
              className={`w-full px-4 py-3 text-2xl font-bold tabular-nums rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${focusRingClass}`}
            />
          </div>

          {/* Selector desplegable interactivo de Etiqueta / Fuente */}
          <div ref={dropdownRef} className="relative">
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">
              {t.modal.sourceLabel}
            </label>
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                isDropdownOpen
                  ? activeBorderClass
                  : 'border-slate-300 dark:border-white/10'
              }`}
            >
              <span
                className={
                  fuente
                    ? 'text-slate-900 dark:text-white font-medium truncate'
                    : 'text-slate-400 dark:text-zinc-500 truncate'
                }
              >
                {fuente || t.modal.selectTagPlaceholder}
              </span>
              <ChevronDown
                size={17}
                className={`text-slate-500 dark:text-zinc-400 shrink-0 transition-transform ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="mt-1.5 w-full rounded-xl bg-white dark:bg-[#1c202b] border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden z-20">
                {/* Crear nueva etiqueta dentro del desplegable */}
                <div className="p-2 border-b border-slate-200 dark:border-white/10">
                  {isCreatingTag ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        ref={newTagInputRef}
                        type="text"
                        value={newTagName}
                        onChange={(e) => setNewTagName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            e.stopPropagation();
                            handleCreateTag();
                          } else if (e.key === 'Escape') {
                            e.preventDefault();
                            setIsCreatingTag(false);
                            setNewTagName('');
                          }
                        }}
                        placeholder={t.modal.newTagPlaceholder}
                        className={`flex-1 min-w-0 px-3 py-1.5 text-sm rounded-lg bg-slate-100 dark:bg-[#14171f] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${focusRingClass}`}
                      />
                      <button
                        type="button"
                        onClick={handleCreateTag}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition shrink-0 cursor-pointer ${primaryBtnClass}`}
                      >
                        {t.modal.addTagBtn}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsCreatingTag(true)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5 transition cursor-pointer ${accentTextClass}`}
                    >
                      <Plus size={15} />
                      <span>{t.modal.createNewTag}</span>
                    </button>
                  )}
                </div>

                {/* Lista de etiquetas persistentes para este tipo */}
                <div className="max-h-24 overflow-y-auto tally-thin-scrollbar divide-y divide-slate-200/60 dark:divide-white/5">
                  {savedTags.length === 0 ? (
                    <p className="px-3.5 py-2 text-xs text-slate-400 dark:text-zinc-500 text-center">
                      {t.modal.noSavedTags}
                    </p>
                  ) : (
                    savedTags.map((tag) => {
                      const isSelected =
                        fuente.trim().toLowerCase() === tag.toLowerCase();
                      return (
                        <div
                          key={tag}
                          className={`flex items-center justify-between gap-2 px-2 ${
                            isSelected
                              ? selectedItemClass
                              : 'text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectTag(tag)}
                            className="flex-1 flex items-center gap-2 px-2 py-1.5 text-left text-sm font-medium truncate cursor-pointer"
                          >
                            <span className="truncate">{tag}</span>
                            {isSelected && <Check size={14} className="shrink-0" />}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeTag(tipo, tag);
                            }}
                            aria-label={t.modal.deleteTagAria}
                            title={t.modal.deleteTagAria}
                            className="p-1 rounded-lg text-slate-400 dark:text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition shrink-0 cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Selector de Fecha visible y totalmente clicable */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">
              {t.modal.dateLabel}
            </label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              onClick={handleDateClick}
              style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
              className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${focusRingClass} cursor-pointer`}
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">
              {t.modal.descriptionLabel}
            </label>
            <textarea
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder={t.modal.descriptionPlaceholder}
              className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-[#1c202b] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 ${focusRingClass} resize-none`}
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            {isEditing ? (
              <button
                type="button"
                onClick={handleDelete}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                  confirmDelete
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20'
                }`}
              >
                <Trash2 size={16} />
                <span>{confirmDelete ? t.modal.confirmDelete : t.modal.deleteBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
              >
                {t.modal.cancelBtn}
              </button>
            )}

            <button
              type="submit"
              className={`flex-1 ${primaryBtnClass} text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer`}
            >
              {isEditing ? t.modal.saveBtn : t.modal.createBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
