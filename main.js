const { app, BrowserWindow, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let mainWindow = null;
let updateDialogShown = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.loadFile(
    path.join(__dirname, 'KannadaQuizMaster_Online_v4', 'index.html')
  );

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function setupAutoUpdater() {
  if (!app.isPackaged) {
    return;
  }

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = false;

  autoUpdater.on('update-downloaded', async () => {
    if (updateDialogShown) {
      return;
    }

    if (mainWindow === null) {
      return;
    }

    if (mainWindow.isDestroyed()) {
      return;
    }

    updateDialogShown = true;

    try {
      const result = await dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'Kannada Quiz Master Update',
        message: 'A new update has been downloaded.',
        detail: 'Select Install and Restart to install the update now. Select Later to install it another time.',
        buttons: ['Install and Restart', 'Later'],
        defaultId: 0,
        cancelId: 1,
        noLink: true
      });

      if (result.response === 0) {
        autoUpdater.quitAndInstall();
      }
    } catch (error) {
      console.error('Update dialog error:', error);
    } finally {
      updateDialogShown = false;
    }
  });

  autoUpdater.on('error', (error) => {
    console.error('Auto update error:', error);
  });

  autoUpdater.checkForUpdates().catch((error) => {
    console.error('Update check failed:', error);
  });
}

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdater();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});