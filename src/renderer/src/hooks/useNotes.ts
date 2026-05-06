import { useCurrentProjectPath } from '@/hooks/useAppSettings'
import { useEffect, useState } from 'react'

export const useNotes = () => {
  const [notes, setNotes] = useState<string[]>([])
  const currentProject = useCurrentProjectPath()

  useEffect(() => {
    const getNotes = async () => {
      const results = await window.api.notes.getNotes(currentProject)
      setNotes(results)
    }
    getNotes()
  }, [currentProject])

  return {
    notes
  }
}
