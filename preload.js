/* eslint-disable @typescript-eslint/no-require-imports */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tallyElectron', {
  saveEmergencyBackup: (jsonString) =>
    ipcRenderer.invoke('tally:save-emergency-backup', jsonString),
  loadEmergencyBackup: () =>
    ipcRenderer.invoke('tally:load-emergency-backup'),
});
