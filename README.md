# Tally

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

**Tally** is a minimalist, local-first, private, and free cross-platform personal finance manager (**Web**, **Windows `.exe`**, and **Android `.apk`**) designed to track and analyze income and expenses without cloud accounts or external servers.

🌐 **Live Web App:** [https://tally-lake-mu.vercel.app](https://tally-lake-mu.vercel.app)

---

## ✨ Key Features

- **💸 Fast Income & Expense Tracking**:
  - Dedicated theme-coded tabs: **Income** (emerald green `emerald-500`) and **Expenses** (coral red `rose-500`), sorted chronologically from newest to oldest.
  - Interactive dropdown for **persistent tags/sources** stored separately for income and expenses (`etiquetasIngresos` and `etiquetasGastos`), with inline creation, deletion, optional notes, and a theme-aware native date picker.

- **🔎 Combined Real-Time Filtering**:
  - Filter simultaneously by text search (source, notes, or date), quick tag pills, and a compact **date filter** (single day or `From` – `To` range).
  - Live recalculation of the **Filtered Total** in the header.

- **📊 Analytical Summary (`sky-500`)**:
  - **Last 4 Periods Comparison** (`Day`, `Week`, `Month`, `Year`) with vertical expense bars (green/red/gray relative to income) and horizontal income reference lines.
  - **Net Savings / Balance** (`Income - Expenses`) and **All-Time Records** cards (highest expense and highest income).
  - **Monthly Comparison Split by Source**: side-by-side **Expenses** and **Income** tables comparing the previous month against the selected month with percentage variation and compact internal scrolling.
  - **Cumulative Annual Daily SVG Chart**: continuous income and expense curves from January 1st through December 31st of the active year, resetting cleanly every new year with interactive daily inspection.

- **🔒 Privacy & Backups**:
  - 100% local storage on your device (`localStorage` under `'Tally-data'`).
  - Manual JSON export and import (`Tally-backup-YYYY-MM-DD.json`).
  - **Automatic Monthly Emergency Backup** (`'Tally-emergency-backup'` in the browser and `Tally-emergency-backup.json` in Electron `userData`), automatically created/overwritten on the 1st of every month and restorable with confirmation from Settings.

- **🎨 Customization & Languages**:
  - Full **Dark Mode** and **Light Mode** support.
  - Localized into **6 languages**: **Español**, **English**, **Français**, **Português**, **Deutsch**, and **Italiano**.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **[Next.js](https://nextjs.org/)** | React framework (App Router) configured with static export (`output: 'export'`) |
| **[TypeScript](https://www.typescriptlang.org/)** | Strict type safety across context, analytics utilities, translations, and UI |
| **[Tailwind CSS](https://tailwindcss.com/)** | Responsive styling with Light/Dark mode and per-tab themes |
| **[Electron](https://www.electronjs.org/)** | Native Windows desktop packaging (`.exe`) and IPC disk backup sync |
| **[Capacitor](https://capacitorjs.com/)** | Native Android mobile packaging (`.apk`) |

---

## 🚀 Development & Build Commands

### 1. Install dependencies & run development server

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build static export (Web)

```bash
npm run build
```

Generates the static `out/` directory ready for web hosting or desktop/mobile packaging.

### 3. Build for Windows (Electron `.exe`)

```bash
npm run build
npm run dist
```

*(Also supports `npm run electron` for local desktop preview or `npm run build:exe`.)*

### 4. Sync & build for Android (Capacitor `.apk`)

```bash
npm run build
npx cap sync android
```

Then open the project in Android Studio with `npx cap open android` or build via Gradle inside `android/` (`./gradlew assembleDebug`).
