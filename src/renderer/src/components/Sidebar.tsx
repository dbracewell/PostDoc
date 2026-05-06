import { ModeToggle } from '@/components/ModeToggle'
import { useOpenFile } from '@/hooks/notes'
import { useAppSettings } from '@/hooks/useAppSettings'
import { useNotes } from '@/hooks/useNotes'
import { cn } from '@/lib/utils'
import { FileTextIcon } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

export const Sidebar = (): React.JSX.Element => {
  const sidebarWidth = useAppSettings((state) => state.sidebarWidth)
  const setSidebarWidth = useAppSettings((state) => state.setSidebarWidth)
  const sideBarVisible = useAppSettings((state) => state.sidebarVisible)
  const openFile = useOpenFile()
  const { notes } = useNotes()
  const activeTab = useAppSettings((state) => (state.activeFile ? state.activeFile.id : null))
  const [isResizing, setIsResizing] = useState(false)
  const [localWidth, setLocalWidth] = useState(300)

  useEffect(() => {
    if (sidebarWidth) setLocalWidth(sidebarWidth)
  }, [sidebarWidth])

  const startResizing = useCallback(() => {
    setIsResizing(true)
  }, [])

  const stopResizing = useCallback(() => {
    if (isResizing) {
      setIsResizing(false)
      setSidebarWidth(localWidth)
    }
  }, [isResizing, localWidth, setSidebarWidth])

  const resize = useCallback(
    (e: MouseEvent) => {
      if (isResizing) {
        const newWidth = Math.min(Math.max(e.clientX, 200), 450)
        setLocalWidth(newWidth)
      }
    },
    [isResizing]
  )

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', resize)
      window.addEventListener('mouseup', stopResizing)
    }
    return () => {
      window.removeEventListener('mousemove', resize)
      window.removeEventListener('mouseup', stopResizing)
    }
  }, [isResizing, resize, stopResizing])

  if (!sideBarVisible) return <></>

  return (
    <div
      className={cn(
        'flex m-1.5 mr-0 group relative min-w-50 print:hidden',
        isResizing ? 'transition-none select-none' : 'transition-all duration-150'
      )}
      id="sidebar"
      style={{ width: `${localWidth}px` }}
    >
      <div className="min-w-0 flex-1 rounded-[1em] flex min-h-0 gap-2 flex-col p-2 bg-sidebar/30 backdrop-blur-xl border">
        <div className="drag-window h-6"></div>
        <ModeToggle />

        <div className="min-w-0 w-full flex flex-col pt-2 flex-1">
          <h2 className="text-xs font-medium text-muted-foreground mb-1 pb-1 border-b">Notes</h2>
          <div className="min-w-0 w-full overflow-y-auto flex flex-col flex-1">
            {notes.map((note) => (
              <div
                key={note}
                className={cn(
                  'flex items-center gap-1 py-1.5 px-2 rounded-md  min-w-0',
                  activeTab === note &&
                    'dark:bg-white/5 bg-neutral-200/50 transition-all text-primary dark:text-primary'
                )}
                onClick={() => {
                  openFile.mutate(note)
                }}
              >
                <FileTextIcon className="size-4 shrink-0" />{' '}
                <h4 className="text-nowrap text-[10pt]! font-medium  truncate">{note}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="w-1.5 absolute top-0 right-0 bottom-0 cursor-col-resize"
        onMouseDown={startResizing}
      />
    </div>
  )
}
