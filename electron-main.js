const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 1280, height: 720, autoHideMenuBar: true, backgroundColor: '#10181b' });
  w.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
