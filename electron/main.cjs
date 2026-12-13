const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { app, BrowserWindow, Notification, ipcMain, shell } = require('electron');
const { createLocalApi } = require('./local-api.cjs');

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  let mainWindow;
  const localApi = createLocalApi(path.join(app.getPath('userData'), 'rooted-data.json'));

  ipcMain.handle('rooted:api-request', (_event, request) => localApi(request));
  ipcMain.handle('rooted:notify', (_event, payload) => {
    if (!Notification.isSupported()) return false;
    const notification = new Notification({
      title: String(payload?.title || 'Rooted'),
      body: String(payload?.body || ''),
    });
    notification.show();
    return true;
  });

  async function createWindow() {
    const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
    const appFileUrl = pathToFileURL(indexPath).href;
    mainWindow = new BrowserWindow({
      width: 1280,
      height: 850,
      minWidth: 360,
      minHeight: 600,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.cjs'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true
      }
    });

    mainWindow.once('ready-to-show', () => mainWindow.show());
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('https://') || url.startsWith('http://')) {
        shell.openExternal(url).catch((error) => console.error('Could not open external link:', error));
      }
      return { action: 'deny' };
    });
    mainWindow.webContents.on('will-navigate', (event, url) => {
      if (url !== appFileUrl && !url.startsWith(`${appFileUrl}#`)) event.preventDefault();
    });
    await mainWindow.loadFile(indexPath);
  }

  app.whenReady().then(createWindow);
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
