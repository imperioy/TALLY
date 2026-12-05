/* eslint-disable @typescript-eslint/no-require-imports */
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs/promises');
const serveModule = require('electron-serve');
const serve = serveModule.default || serveModule;

const loadURL = serve({ directory: 'out' });

let mainWindow;

function getEmergencyBackupPath() {
  return path.join(app.getPath('userData'), 'Tally-emergency-backup.json');
}

ipcMain.handle('tally:save-emergency-backup', async (_event, jsonString) => {
  try {
    if (typeof jsonString !== 'string') return false;
    const targetPath = getEmergencyBackupPath();
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, jsonString, 'utf8');
    return true;
  } catch (err) {
    console.error('Error saving Tally emergency backup on disk:', err);
    return false;
  }
});

ipcMain.handle('tally:load-emergency-backup', async () => {
  try {
    const targetPath = getEmergencyBackupPath();
    const content = await fs.readFile(targetPath, 'utf8');
    return content;
  } catch (err) {
    if (err && err.code !== 'ENOENT') {
      console.error('Error reading Tally emergency backup from disk:', err);
    }
    return null;
  }
});

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    title: 'Tally',
    icon: path.join(__dirname, 'public', 'tally.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  await loadURL(mainWindow);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.setName('Tally');

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
