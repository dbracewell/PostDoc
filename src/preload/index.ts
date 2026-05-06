import { electronAPI } from '@electron-toolkit/preload'
import { contextBridge, ipcRenderer } from 'electron'

// Custom APIs for renderer
const api = {
  onProjectOpened: (callback: (data: Record<string, unknown>) => void) => {
    ipcRenderer.on('menu:project-opened', (_event, path) => callback(path))
  },
  store: {
    get: () => ipcRenderer.invoke('store:get'),
    set: (data: string) => ipcRenderer.invoke('store:set', data)
  },
  darkMode: {
    toggle: () => ipcRenderer.invoke('dark-mode:toggle'),
    set: (mode: 'light' | 'dark' | 'system') => ipcRenderer.invoke('theme:set', mode),
    system: () => ipcRenderer.invoke('dark-mode:system')
  },
  dialog: {
    openProject: () => ipcRenderer.invoke('dialog:openProject')
  },
  notes: {
    getNotes: (project: string | null) => ipcRenderer.invoke('notes:getNotes', project),
    readNote: (project: string, note: string) =>
      ipcRenderer.invoke('notes:readNote', project, note),
    saveNote: (project: string, note: string, content: string) =>
      ipcRenderer.invoke('notes:saveNote', project, note, content)
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
