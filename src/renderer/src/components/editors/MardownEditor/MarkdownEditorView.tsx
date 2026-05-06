import { getPostDocTheme, postDocHighlightStyle } from '@/components/editors/MardownEditor/theme'
import { useTheme } from '@/components/ThemeProvider'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { markdown, markdownLanguage } from '@codemirror/lang-markdown'
import { syntaxHighlighting } from '@codemirror/language'
import { languages } from '@codemirror/language-data'
import { EditorState } from '@codemirror/state'
import { EditorView, highlightActiveLine, keymap } from '@codemirror/view'
import { useEffect, useRef } from 'react'

const pasteImageHandler = EditorView.domEventHandlers({
  paste(event, view) {
    const clipboardData = event.clipboardData
    if (!clipboardData) return false

    // Check if there are any files in the clipboard
    const items = Array.from(clipboardData.items)
    const imageItem = items.find((item) => item.type.startsWith('image/'))

    if (imageItem) {
      // Prevent the default paste behavior
      event.preventDefault()

      const file = imageItem.getAsFile()
      if (!file) return false

      const savedFileName = `Pasted_Image_${Date.now()}.png`
      const markdownImageSyntax = `\n![${file.name}](${savedFileName})\n`
      const transaction = view.state.replaceSelection(markdownImageSyntax)
      view.dispatch(transaction)

      return true // We handled the event
    }

    return false // Not an image, let CodeMirror handle normal text paste
  }
})

export const MarkdownEditorView = ({
  content,
  setContent
}: {
  content: string
  setContent: (string) => void
}) => {
  const editorRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const { theme } = useTheme()

  useEffect(() => {
    if (!editorRef.current) return

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        setContent(update.state.doc.toString())
      }
    })

    const state = EditorState.create({
      doc: content,
      extensions: [
        history(),
        keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
        markdown({
          base: markdownLanguage,
          codeLanguages: languages,
          addKeymap: true
        }),
        getPostDocTheme(theme === 'dark'),
        syntaxHighlighting(postDocHighlightStyle),
        updateListener,
        highlightActiveLine(),
        pasteImageHandler,
        EditorView.lineWrapping
      ]
    })

    const view = new EditorView({
      state,
      parent: editorRef.current
    })

    viewRef.current = view

    return () => {
      view.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const view = viewRef.current
    if (view) {
      const currentDoc = view.state.doc.toString()
      if (content !== currentDoc) {
        view.dispatch({
          changes: { from: 0, to: currentDoc.length, insert: content }
        })
      }
    }
  }, [content])

  return (
    <div className="grow select-text prose min-w-0 h-full w-full max-w-full! overflow-hidden print:hidden">
      <div ref={editorRef} className="overflow-auto w-full h-full min-w-0" />
    </div>
  )
}
