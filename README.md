# Tally

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

**Tally** es un gestor de finanzas personales *local-first*, privado, gratuito y multiplataforma (**Web**, **Windows `.exe`** y **Android `.apk`**), diseñado con una interfaz minimalista para registrar y analizar ingresos y gastos sin depender de cuentas en la nube ni servidores externos.

---

## ✨ Características principales

- **💸 Registro rápido de Ingresos y Gastos**:
  - Pestañas diferenciadas por temática: **Ingresos** (verde esmeralda `emerald-500`) y **Gastos** (rojo coral `rose-500`), ordenadas cronológicamente del movimiento más reciente al más antiguo.
  - Desplegable interactivo de **etiquetas/fuentes persistentes** separado para ingresos y gastos (`etiquetasIngresos` y `etiquetasGastos`), con creación rápida inline, eliminación, notas opcionales y selector de fecha nativo adaptado al tema.

- **🔎 Filtros combinados en tiempo real**:
  - Búsqueda por texto (fuente, notas o fecha), filtro rápido por píldoras de etiqueta y selector compacto de **fecha** (un día concreto o rango `Desde` – `Hasta`).
  - Recálculo instantáneo del **Total filtrado** en la cabecera.

- **📊 Resumen analítico (`sky-500`)**:
  - **Comparativa de los últimos 4 periodos** (`Día`, `Semana`, `Mes`, `Año`) con barra vertical de gasto (verde/rojo/gris según supere o no al ingreso) y línea horizontal de referencia para el ingreso.
  - **Balance neto total** (`Ingresos - Gastos`) y tarjetas de **récords máximos** (mayor gasto y mayor ingreso registrados).
  - **Comparativa mensual dividida por fuente**: bloques paralelos de **Gastos** e **Ingresos** comparando el mes anterior frente al mes seleccionado, con variación porcentual y scroll interno compacto.
  - **Gráfico anual acumulado diario (SVG)**: evolución continua de ingresos y gastos desde el 1 de enero hasta el 31 de diciembre del año en curso, con reinicio automático al empezar cada año e inspección interactiva por día.

- **🔒 Privacidad y copias de seguridad**:
  - Almacenamiento 100 % local en el dispositivo (`localStorage` bajo la clave `'Tally-data'`).
  - Exportación e importación manual en JSON (`Tally-backup-YYYY-MM-DD.json`).
  - **Backup de emergencia mensual automático** (`'Tally-emergency-backup'` en navegador y `Tally-emergency-backup.json` en `userData` en Electron), generado/actualizado automáticamente el día 1 de cada mes y restaurable desde **Ajustes** con confirmación previa.

- **🎨 Personalización e idiomas**:
  - Soporte completo para **Modo Oscuro** y **Modo Claro**.
  - Traducida íntegramente a **6 idiomas**: **Español**, **English**, **Français**, **Português**, **Deutsch** e **Italiano**.

---

## 🛠️ Stack tecnológico

| Tecnología | Uso |
| :--- | :--- |
| **[Next.js](https://nextjs.org/)** | Framework React (App Router) con exportación estática (`output: 'export'`) |
| **[TypeScript](https://www.typescriptlang.org/)** | Tipado estricto en contexto, utilidades de análisis, traducción y UI |
| **[Tailwind CSS](https://tailwindcss.com/)** | Diseño responsivo con soporte para modo claro/oscuro y temáticas por pestaña |
| **[Electron](https://www.electronjs.org/)** | Empaquetado nativo para escritorio Windows (`.exe`) e IPC para backup en disco |
| **[Capacitor](https://capacitorjs.com/)** | Empaquetado nativo para Android (`.apk`) |

---

## 🚀 Desarrollo y compilación

### 1. Instalar dependencias y arrancar en desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 2. Compilar exportación estática (Web)

```bash
npm run build
```

Genera la carpeta estática `out/` lista para desplegar o empaquetar en escritorio y móvil.

### 3. Compilar para Windows (Electron `.exe`)

```bash
npm run build
npm run dist
```

*(También disponible como `npm run electron` para previsualizar en ventana local o `npm run build:exe`.)*

### 4. Sincronizar y compilar para Android (Capacitor `.apk`)

```bash
npm run build
npx cap sync android
```

Después abre el proyecto en Android Studio con `npx cap open android` o compila con Gradle desde `android/` (`./gradlew assembleDebug`).
