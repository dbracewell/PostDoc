import { useProject } from '@/hooks/useProject'
import { useEffect } from 'react'

export const useMenuListener = () => {
  const { openProject } = useProject()

  useEffect(() => {
    window.api.onProjectOpened((data: Record<string, unknown>) => {
      openProject(data)
    })
  }, [])

  return null
}
