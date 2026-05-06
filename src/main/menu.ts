import { app, BrowserWindow, Menu, MenuItemConstructorOptions } from 'electron'
import { handleFileOpen } from './dialogs'

const isMac = process.platform === 'darwin'

export const setupAppMenu = () => {
  const template: MenuItemConstructorOptions[] = [
    // 1. macOS App Menu
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: 'about' },
              {
                label: 'Settings...',
                accelerator: 'CmdOrCtrl+,',
                click: async (_, window) => {
                  if (window instanceof BrowserWindow) {
                    const result = await handleFileOpen()
                    if (result != null) {
                      window.webContents.send('menu:project-opened', result)
                    }
                  }
                }
              },
              { type: 'separator' },
              { role: 'services' },
              { type: 'separator' },
              { role: 'hide' },
              { role: 'hideOthers' },
              { role: 'unhide' },
              { type: 'separator' },
              { role: 'quit' }
            ] as MenuItemConstructorOptions[]
          }
        ]
      : []),

    // 2. File Menu
    {
      label: 'File',
      submenu: [
        {
          label: 'New Project...',
          click: async (_, window) => {
            if (window instanceof BrowserWindow) {
              const result = await handleFileOpen()
              if (result != null) {
                window.webContents.send('menu:project-opened', result)
              }
            }
          }
        },
        {
          label: 'Open Project...',
          click: async (_, window) => {
            if (window instanceof BrowserWindow) {
              const result = await handleFileOpen()
              if (result != null) {
                window.webContents.send('menu:project-opened', result)
              }
            }
          }
        },
        { type: 'separator' },
        {
          label: 'New Note',
          accelerator: 'CmdOrCtrl+N',
          click: (_, window) => {
            if (window instanceof BrowserWindow) {
              window.webContents.print()
            }
          }
        },
        { type: 'separator' },
        {
          label: 'Print...',
          accelerator: 'CmdOrCtrl+P',
          click: (_, window) => {
            if (window instanceof BrowserWindow) {
              window.webContents.print()
            }
          }
        },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' }
      ] as MenuItemConstructorOptions[]
    },

    // 3. Edit Menu
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        ...(isMac
          ? [
              { role: 'pasteAndMatchStyle' },
              { role: 'delete' },
              { role: 'selectAll' },
              { type: 'separator' },
              {
                label: 'Speech',
                submenu: [
                  { role: 'startSpeaking' },
                  { role: 'stopSpeaking' }
                ] as MenuItemConstructorOptions[]
              }
            ]
          : [{ role: 'delete' }, { type: 'separator' }, { role: 'selectAll' }])
      ] as MenuItemConstructorOptions[]
    },

    // 4. View Menu
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ] as MenuItemConstructorOptions[]
    }
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}
