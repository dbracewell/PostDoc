import { MarkdownEditor } from '@/components/editors/MardownEditor'
import { Sidebar } from '@/components/Sidebar'
import { StatusBar } from '@/components/StatusBar'
import { TitleBar } from '@/components/TitleBar'
import { useMenuListener } from '@/hooks/useMenuListener'
import { usePrintTheme } from '@/hooks/usePrintTheme'

function App(): React.JSX.Element {
  useMenuListener()
  usePrintTheme()
  
  return (
    <>
      <Sidebar />
      <div className="flex flex-1 min-w-0 min-h-0 flex-col grow overflow-hidden">
        <TitleBar />
        <main className="mt-2 min-w-0 flex flex-1 flex-col min-h-0">
          <MarkdownEditor />
        </main>
        <StatusBar />
      </div>
    </>
  )
}

export default App
