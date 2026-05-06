import { useAppSettings, useCurrentProjectPath } from '@/hooks/useAppSettings'
import { useMutation } from '@tanstack/react-query'

export const useProject = () => {
  const currentProject = useCurrentProjectPath()
  const activeFile = useAppSettings((state) => state.activeFile)
  const openProject = useAppSettings((state) => state.openProject)
  const closeProject = useAppSettings((state) => state.closeProject)

  const openProjectMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (currentProject && activeFile) {
        await window.api.notes.saveNote(currentProject, activeFile.name, activeFile.content)
      }
      openProject(data)
    }
  })

  const closeProjectMutation = useMutation({
    mutationFn: async () => {
      if (currentProject && activeFile) {
        await window.api.notes.saveNote(currentProject, activeFile.name, activeFile.content)
      }
      closeProject()
    }
  })

  return {
    currentProject,
    openProject: openProjectMutation.mutate,
    closeProject: closeProjectMutation.mutate
  }
}
