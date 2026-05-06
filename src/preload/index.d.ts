declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      onProjectOpened: (callback: (data: Record<string, unknown>) => void) => Promise<void>
      store: {
        get: () => Promise<string | null>
        set: (data: string) => Promise<void>
      }
      darkMode: {
        toggle: () => Promise<void>
        system: () => Promise<void>
        set: (mode: 'light' | 'dark' | 'system') => Promise<void>
      }
      dialog: {
        openProject: () => Promise<string | null>
      }
      notes: {
        getNotes: (project: string | null) => Promise<string[]>
        readNote: (project: string, note: string) => Promise<string>
        saveNote: (project: string, note: string, content: string) => Promise<void>
      }
    }
  }
}

export {}
