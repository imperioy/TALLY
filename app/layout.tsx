'use client';

import './globals.css';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Settings,
  Wallet,
} from 'lucide-react';
import { useEffect } from 'react';

function NavigationContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, language, t } = useFinance();

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((err) => console.error(err));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [theme]);

  const isIncomeActive = pathname === '/';
  const isExpensesActive = pathname === '/gastos';
  const isSummaryActive = pathname === '/resumen';

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 bg-slate-50 text-slate-900 dark:bg-[#0a0c10] dark:text-white">
      <header className="bg-white/95 dark:bg-[#14171f]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none sticky top-0 z-30 px-4 py-3 transition-colors">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="bg-sky-500 text-white p-1.5 rounded-xl shadow-sm shadow-sky-500/20 group-hover:bg-sky-400 transition">
              <Wallet size={20} strokeWidth={2.2} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {t.nav.appTitle}
            </h1>
          </Link>

          <Link
            href="/ajustes"
            className={`p-2 rounded-xl transition ${
              pathname === '/ajustes'
                ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'
            }`}
            title={t.nav.settings}
            aria-label={t.nav.settings}
          >
            <Settings size={21} />
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-5 pb-24">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-[#14171f]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/10 shadow-[0_-1px_8px_rgba(15,23,42,0.05)] dark:shadow-none py-2 px-4 z-30 transition-colors">
        <div className="max-w-2xl mx-auto flex justify-around items-center">
          <Link
            href="/"
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl text-xs font-medium transition ${
              isIncomeActive
                ? 'text-emerald-600 dark:text-emerald-500'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <ArrowDownLeft size={22} strokeWidth={isIncomeActive ? 2.4 : 1.9} />
            <span>{t.nav.income}</span>
          </Link>

          <Link
            href="/gastos"
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl text-xs font-medium transition ${
              isExpensesActive
                ? 'text-rose-600 dark:text-rose-500'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <ArrowUpRight size={22} strokeWidth={isExpensesActive ? 2.4 : 1.9} />
            <span>{t.nav.expenses}</span>
          </Link>

          <Link
            href="/resumen"
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl text-xs font-medium transition ${
              isSummaryActive
                ? 'text-sky-600 dark:text-sky-500'
                : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3 size={22} strokeWidth={isSummaryActive ? 2.4 : 1.9} />
            <span>{t.nav.summary}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <title>Tally</title>
        <meta
          name="description"
          content="Control de finanzas personales minimalista y local-first."
        />
        <meta property="og:title" content="Tally" />
        <meta
          property="og:description"
          content="Control de finanzas personales minimalista y local-first."
        />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/tally.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/tally.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0a0c10" />
      </head>
      <body className="antialiased font-sans bg-slate-50 text-slate-900 dark:bg-[#0a0c10] dark:text-white transition-colors duration-200">
        <FinanceProvider>
          <NavigationContent>{children}</NavigationContent>
        </FinanceProvider>
      </body>
    </html>
  );
}
