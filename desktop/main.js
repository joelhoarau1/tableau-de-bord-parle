// Application de bureau du Tableau de bord PARLE (Windows et macOS).
// Elle ouvre la même page que le site (index.html), copiée dans le dossier app/ au moment de la fabrication.
// Les données restent sur l'ordinateur (stockage local de l'application).
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
const externe = url => /^(https?:|mailto:)/i.test(url);

function ouvrir() {
  win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    minHeight: 500,
    title: 'Tableau de bord PARLE',
    icon: path.join(__dirname, 'app', 'icon-512.png'),
    autoHideMenuBar: true,
    backgroundColor: '#ffffff',
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // Liens vers des progressions en ligne : navigateur par défaut.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (externe(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('file:')) return;
    e.preventDefault();
    if (externe(url)) shell.openExternal(url);
  });
  win.on('closed', () => { win = null; });
}

app.on('second-instance', () => {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.focus();
});

app.whenReady().then(() => {
  ouvrir();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) ouvrir(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
