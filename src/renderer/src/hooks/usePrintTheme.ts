import { useTheme } from '@/components/ThemeProvider'
import { useAppSettings } from '@/hooks/useAppSettings'
import { useEffect } from 'react'

export const usePrintTheme = () => {
  const { theme, setTheme } = useTheme()
  const isDarkMode = theme === 'dark'
  const activeFileMode = useAppSettings((state) => state.activeFileMode)
  const setActiveFileMode = useAppSettings((state) => state.setActiveFileMode)

  useEffect(() => {
    const handleBeforePrint = () => {
      if (activeFileMode === 'edit') {
        localStorage.setItem('temp-filemode', 'edit')
        setActiveFileMode('view')
      }
      if (isDarkMode) {
        window.document.documentElement.classList.remove('dark')
        window.document.documentElement.classList.add('light')
        localStorage.setItem('vite-ui-theme', 'light')
      }
    }

    const handleAfterPrint = () => {
      if (localStorage.getItem('temp-filemode') === 'edit') {
        localStorage.removeItem('temp-filemode')
        setActiveFileMode('edit')
      }
      if (isDarkMode) {
        window.document.documentElement.classList.remove('light')
        window.document.documentElement.classList.add('dark')
        localStorage.setItem('vite-ui-theme', 'dark')
      }
    }

    window.addEventListener('beforeprint', handleBeforePrint)
    window.addEventListener('afterprint', handleAfterPrint)

    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint)
      window.removeEventListener('afterprint', handleAfterPrint)
    }
  }, [isDarkMode, setTheme])

  return null
}
