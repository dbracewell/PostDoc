import { create } from 'zustand'
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware'

const storage: StateStorage = {
  getItem: async (): Promise<string | null> => {
    return await window.api.store.get()
  },
  setItem: async (_name, value): Promise<void> => {
    await window.api.store.set(value)
  },
  removeItem: async (_: string) => {}
}

export interface FileData {
  id: string
  name: string
  content: string
  lastModified: number
}

interface AppSettings {
  sidebarWidth: number
  sidebarVisible: boolean
  currentProject: Record<string, unknown> | null
  files: Record<string, FileData>
  openFileIds: string[]
  activeFile: FileData | null
  activeFileMode: 'edit' | 'view'

  closeProject: () => void
  openProject: (data: Record<string, unknown> | null) => void

  openFile: (file: FileData) => void
  closeFile: (id: string) => void
  setActiveFile: (id: string | null) => void
  setActiveFileMode: (mode: 'edit' | 'view') => void
  toggleActiveFileMode: () => void
  updateActiveFileContent: (content: string) => void

  setSidebarWidth: (width: number) => void
  setSidebarVisible: (visible: boolean) => void
}

const setActiveFile = (id: string | null, state: AppSettings) => {
  if (id == null || state.openFileIds.includes(id) || state.activeFile?.id !== id) {
    const files = state.files
    const activeFile = state.activeFile
    return {
      activeFile: id ? { ...files[id] } : null,
      files: activeFile ? { ...files, [activeFile.id]: activeFile } : files
    }
  }
  return state
}

const openFile = (file: FileData, state: AppSettings) => {
  if (state.openFileIds.includes(file.id)) {
    return state
  }
  const activeFile = state.activeFile
  const updatedFiles = activeFile ? { ...state.files, [activeFile.id]: activeFile } : state.files
  return {
    openFileIds: [...state.openFileIds, file.id],
    files: {
      ...updatedFiles,
      [file.id]: file
    },
    activeFile: { ...file }
  }
}

const cloeFile = (id: string, state: AppSettings) => {
  if (!state.openFileIds.includes(id)) {
    return state
  }
  const { [id]: toRemove, ...remaining } = state.files
  const newOpenFileIds = state.openFileIds.filter((openId) => openId !== id)
  let newActiveFile = state.activeFile
  if (newActiveFile?.id === id) {
    newActiveFile =
      newOpenFileIds.length > 0 ? remaining[newOpenFileIds[newOpenFileIds.length - 1]] : null
  }
  return {
    openFileIds: newOpenFileIds,
    files: remaining,
    activeFile: newActiveFile
  }
}

const updateActiveFileContent = (content: string, state: AppSettings) => {
  const activeFile = state.activeFile
  if (activeFile) {
    return {
      activeFile: { ...activeFile, content, lastModified: Date.now() },
      files: {
        ...state.files,
        [activeFile.id]: {
          ...activeFile,
          content: content,
          lastModified: Date.now()
        }
      }
    }
  }
  return state
}

export const useAppSettings = create<AppSettings>()(
  persist(
    (set) => ({
      files: {},
      openFileIds: [],
      activeFile: null,
      sidebarWidth: 300,
      sidebarVisible: true,
      currentProject: null,
      activeFileMode: 'edit',

      openProject: (project) =>
        set(() => ({
          currentProject: project,
          files: {},
          activeFile: null
        })),
      closeProject: () =>
        set(() => ({
          files: {},
          activeFile: null,
          currentProject: null
        })),

      openFile: (file) => set((state) => openFile(file, state)),
      closeFile: (id) => set((state) => cloeFile(id, state)),
      setActiveFile: (id) => set((state) => setActiveFile(id, state)),
      setActiveFileMode: (mode) => set(() => ({ activeFileMode: mode })),
      toggleActiveFileMode: () =>
        set((state) => ({ activeFileMode: state.activeFileMode === 'edit' ? 'view' : 'edit' })),
      updateActiveFileContent: (content: string) =>
        set((state) => updateActiveFileContent(content, state)),

      setSidebarVisible: (visible) => set(() => ({ sidebarVisible: visible })),
      setSidebarWidth: (width) => set(() => ({ sidebarWidth: width }))
    }),
    {
      name: '<APP_NAME>',
      storage: createJSONStorage(() => storage)
    }
  )
)

export const useCurrentProjectPath = () =>
  useAppSettings((state) => state.currentProject?.path as string | null)
