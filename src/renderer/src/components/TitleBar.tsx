import { Button } from '@/components/ui/button'
import { useCloseFile, useSetActiveFile } from '@/hooks/notes'
import { useAppSettings, useCurrentProjectPath } from '@/hooks/useAppSettings'
import { cn } from '@/lib/utils'
import {
  BookOpenTextIcon,
  EditIcon,
  GraduationCapIcon,
  MenuIcon,
  PlusIcon,
  SearchIcon,
  XIcon
} from 'lucide-react'

export const TitleBar = () => {
  return (
    <div id="titlebar" className="flex-col! h-fit! print:hidden">
      <Toolbar />
      <TabBar />
    </div>
  )
}

const Toolbar = () => {
  const activeFileMode = useAppSettings((state) => state.activeFileMode)
  const isEditing = activeFileMode === 'edit'
  const toggleActiveFileMode = useAppSettings((state) => state.toggleActiveFileMode)
  const currentProject = useCurrentProjectPath()
  return (
    <div className="flex min-w-0 w-full items-center justify-between overflow-hidden p-2 pt-4 h-10 text-lg ">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <GraduationCapIcon /> PostDoc:
        <span className="flex-1  text-sm text-muted-foreground truncate">
          {currentProject ? currentProject : 'Open a project to begin'}
        </span>
      </div>
      <div className="flex min-w-0 items-center gap-2">
        <Button
          title="Create New Note"
          variant="toolbar"
          size="toolbar"
          onClick={() => {
            prompt('Note Title')
          }}
        >
          <PlusIcon />
        </Button>
        <Button
          title={`Toggle ${isEditing ? 'View' : 'Edit'} Mode`}
          variant="toolbar"
          size="toolbar"
          onClick={() => toggleActiveFileMode()}
        >
          {isEditing ? (
            <BookOpenTextIcon className="size-3.5" />
          ) : (
            <EditIcon className="size-3.5" />
          )}
        </Button>
        <div className="w-4" />
        <Button
          variant="outline"
          className="size-8  rounded-full! no-drag gap-0 hover:gap-1 hover:border-2 hover:w-50 hover:justify-start transition-all group duration-200 shrink-0"
        >
          <SearchIcon />
          <span className="text-muted-foreground w-0 opacity-0 group-hover:opacity-100 group-hover:w-fit">
            Search...
          </span>
        </Button>
      </div>
    </div>
  )
}

const TabBar = () => {
  const tabs = Object.values(useAppSettings((state) => state.files))
  return (
    <div className="flex w-full items-center justify-between pl-1 overflow-hidden gap-2 mt-2 no-drag ">
      <div className="flex items-center justify-between dark:bg-white/5 bg-neutral-200/80 rounded-full flex-1 overflow-x-scroll hide-scrollbar">
        {tabs.map((t) => (
          <Tab key={t.id} tab={{ id: t.id, name: t.name }} />
        ))}
      </div>
      <Button variant="ghost" size="icon-xs" className="shrink-0">
        <MenuIcon />
      </Button>
    </div>
  )
}

const Tab = ({ tab }: { tab: { id: string; name: string } }) => {
  const setActiveFile = useSetActiveFile()
  const closeFile = useCloseFile()
  const activeFileId = useAppSettings((state) => state.activeFile?.id)
  const isActive = activeFileId === tab.id
  return (
    <div
      className={cn(
        'grow rounded-full flex items-center justify-between px-1 h-7 min-w-30 relative overflow-hidden group',
        isActive
          ? 'dark:bg-white/20 shadow-sm bg-neutral-50 border dark:border-white/25'
          : 'bg-transparent hover:bg-neutral-200/30 dark:hover:bg-white/5 text-muted-foreground'
      )}
      onClick={() => {
        setActiveFile.mutate(tab.id)
      }}
    >
      <Button
        variant="ghost"
        size="icon-xs"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          closeFile.mutate(tab.id)
        }}
        className="text-transparent dark:group-hover:text-white group-hover:text-black rounded-full size-4! m-0! no-drag z-10"
      >
        <XIcon />
      </Button>
      <h2 className="inset-x-1 absolute left-6 right-6 top-1/4 bottom-0  truncate text-center text-xs font-medium block">
        {tab.name}
      </h2>
    </div>
  )
}
