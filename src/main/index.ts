import { electronApp, is, optimizer } from '@electron-toolkit/utils'
import { app, BrowserWindow, ipcMain, nativeTheme, shell } from 'electron'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import * as path from 'path'
import icon from '../../resources/icon.png?asset'
import { handleFileOpen } from './dialogs'
import { setupAppMenu } from './menu'
import { getNotes, readNote, saveNote } from './notes'

const storePath = path.join(app.getPath('userData'), 'config.json')

function initIpcHandlers(): void {
  ipcMain.handle('store:get', () => {
    if (existsSync(storePath)) {
      return readFileSync(storePath, 'utf8')
    }
    return JSON.stringify({})
  })

  ipcMain.handle('store:set', (_, data: string) => {
    writeFileSync(storePath, data)
  })

  ipcMain.handle('dark-mode:toggle', () => {
    if (nativeTheme.shouldUseDarkColors) {
      nativeTheme.themeSource = 'light'
    } else {
      nativeTheme.themeSource = 'dark'
    }
    return nativeTheme.shouldUseDarkColors
  })

  ipcMain.handle('theme:set', (_, mode: 'dark' | 'light' | 'system') => {
    if (nativeTheme.shouldUseDarkColors) {
      nativeTheme.themeSource = mode
    } else {
      nativeTheme.themeSource = mode
    }
    return nativeTheme.shouldUseDarkColors
  })

  ipcMain.handle('dark-mode:system', () => {
    nativeTheme.themeSource = 'system'
  })

  ipcMain.handle('dialog:openProject', async () => {
    return await handleFileOpen()
  })

  ipcMain.handle('notes:getNotes', async (_, directory: string) => {
    return await getNotes(directory)
  })

  ipcMain.handle('notes:readNote', async (_, project: string, note: string) => {
    return readNote(project, note)
  })

  ipcMain.handle('notes:saveNote', async (_, project: string, note: string, content: string) => {
    saveNote(project, note, content)
  })
}

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    minWidth: 800,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    trafficLightPosition: { x: 20, y: 20 },
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  setupAppMenu()

  initIpcHandlers()

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
