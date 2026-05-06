import { MarkdownEditorView } from '@/components/editors/MardownEditor/MarkdownEditorView'
import { MarkdownViewerView } from '@/components/editors/MardownEditor/MarkdownViewerView'
import { Button } from '@/components/ui/button'
import { useActiveFileContent } from '@/hooks/notes'
import { useAppSettings } from '@/hooks/useAppSettings'
import { BookOpenTextIcon, EditIcon } from 'lucide-react'

export const MarkdownEditor = () => {
  const { content, setContent } = useActiveFileContent()
  const activeFileMode = useAppSettings((state) => state.activeFileMode)
  const isEditing = activeFileMode === 'edit'
  const toggleActiveFileMode = useAppSettings((state) => state.toggleActiveFileMode)
  if (content == null) {
    return null
  }

  return (
    <div className="min-w-0 min-h-0 flex-1 flex flex-col w-full overflow-hidden ">
      {/*<div className="w-full flex justify-end px-2 border-t print:hidden">
        <Button
          variant="ghost"
          className="p-1.5! hover:text-foreground! text-muted-foreground!"
          onClick={() => toggleActiveFileMode()}
        >
          {isEditing ? (
            <BookOpenTextIcon className="size-3.5" />
          ) : (
            <EditIcon className="size-3.5" />
          )}
        </Button>
      </div>*/}
      <div className="bg-darker-background p-2 overflow-hidden flex-1 min-h-0 min-w-0 border-y print:border-0">
        {isEditing ? (
          <MarkdownEditorView content={content} setContent={setContent} />
        ) : (
          <MarkdownViewerView content={content} />
        )}
      </div>
    </div>
  )
}
