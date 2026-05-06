import { FileData, useAppSettings, useCurrentProjectPath } from '@/hooks/useAppSettings'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'

export const useSaveFile = (id: string) => {
  const project = useCurrentProjectPath()
  const fileData = useAppSettings((state) => state.files[id])
  return useMutation({
    mutationFn: async () => {
      await window.api.notes.saveNote(project!, fileData.name, fileData.content)
    }
  })
}

export const useSetActiveFile = () => {
  const project = useCurrentProjectPath()
  const activeFile = useAppSettings((state) => state.activeFile)
  const setActiveId = useAppSettings((state) => state.setActiveFile)
  return useMutation({
    mutationFn: async (id: string) => {
      if (activeFile) {
        await window.api.notes.saveNote(project!, activeFile.name, activeFile.content)
      }
      setActiveId(id)
    }
  })
}

export const useCloseFile = () => {
  const project = useCurrentProjectPath()
  const activeFile = useAppSettings((state) => state.activeFile)
  const closeFile = useAppSettings((state) => state.closeFile)
  return useMutation({
    mutationFn: async (id: string) => {
      if (project && activeFile) {
        await window.api.notes.saveNote(project, activeFile.name, activeFile.content)
      }
      closeFile(id)
    }
  })
}

export const useOpenFile = () => {
  const project = useCurrentProjectPath()
  const openFileIds = useAppSettings((state) => state.openFileIds)
  const addOpenFile = useAppSettings((state) => state.openFile)
  const activeFile = useAppSettings((state) => state.activeFile)
  const setActiveFile = useAppSettings((state) => state.setActiveFile)
  return useMutation({
    mutationFn: async (filename: string) => {
      if (project == null) return

      if (project && !openFileIds.includes(filename)) {
        const content = await window.api.notes.readNote(project, filename)
        const newFile: FileData = {
          id: filename,
          name: filename,
          content,
          lastModified: Date.now()
        }
        if (activeFile) {
          await window.api.notes.saveNote(project, activeFile.name, activeFile.content)
        }
        addOpenFile(newFile)
      } else if (openFileIds.includes(filename)) {
        if (activeFile) {
          await window.api.notes.saveNote(project, activeFile.name, activeFile.content)
        }
        setActiveFile(filename)
      }
    }
  })
}

export const useActiveFileContent = () => {
  const project = useCurrentProjectPath()
  const [lastActiveFile, setLastActiveFile] = useState<string | null>(null)
  const activeFile = useAppSettings((state) => state.activeFile)
  const isJustActivated = useRef(false)
  const updateActiveFileContent = useAppSettings((state) => state.updateActiveFileContent)
  const content = activeFile?.content
  const filename = activeFile?.name

  useEffect(() => {
    if (activeFile == null) {
      isJustActivated.current = true
      return
    }
    if (lastActiveFile == null || lastActiveFile !== activeFile.id) {
      setLastActiveFile(activeFile.id)
      isJustActivated.current = true
    } else {
      isJustActivated.current = false
    }
  }, [activeFile, lastActiveFile])

  useEffect(() => {
    if (project == null || content == null || isJustActivated.current) {
      isJustActivated.current = false
      return
    }
    const timer = setTimeout(async () => {
      await window.api.notes.saveNote(project, filename!, content)
    }, 3000)
    return () => clearTimeout(timer)
  }, [content, filename, project])

  return {
    content: activeFile?.content,
    setContent: updateActiveFileContent
  }
}
