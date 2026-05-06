import { HighlightStyle } from '@codemirror/language'
import { EditorView } from '@codemirror/view'
import { tags as t } from '@lezer/highlight'

export const getPostDocTheme = (isDark: boolean) =>
  EditorView.theme(
    {
      '&': {
        color: 'var(--color-foreground)',
        backgroundColor: 'var(--color-darker-background)',
        height: '100%'
      },
      '.cm-content': {
        caretColor: '#58a6ff',
        color: 'var(--color-foreground)',
        margin: '0 auto',
        lineHeight: '1.75'
      },
      '.cm-activeLine': { backgroundColor: '#6699ff0b' },
      '&.cm-focused': { outline: 'none' },
      '.cm-scroller': { overflow: 'auto' }
    },
    { dark: isDark }
  )

export const postDocHighlightStyle = HighlightStyle.define([
  {
    tag: t.heading1,
    fontSize: 'var(--editor-h1-size)',
    fontWeight: 'var(--editor-h1-weight)',
    color: 'var(--color-foreground)',
    marginTop: 'var(--editor-h1-mt)',
    marginBottom: 'var(--editor-h1-mb)',
    lineHeight: '1.1'
  },
  {
    tag: t.heading2,
    fontSize: 'var(--editor-h2-size)',
    fontWeight: 'var(--editor-h2-weight)',
    color: 'var(--color-foreground)',
    marginTop: '2em',
    marginBottom: '1em',
    lineHeight: '1.33'
  },
  {
    tag: t.link,
    color: 'var(--color-editor-accent)',
    textDecoration: 'underline',
    fontWeight: '500'
  },
  {
    tag: t.heading3,
    fontSize: '1.25em',
    fontWeight: '600',
    color: 'var(--color-foreground)',
    marginTop: '1.6em',
    marginBottom: '0.6em',
    lineHeight: '1.6'
  },
  {
    tag: t.heading4,
    fontSize: '1em',
    fontWeight: '600',
    color: 'var(--color-foreground)',
    marginTop: '1.5em',
    marginBottom: '0.5em',
    lineHeight: '1.5'
  },

  // Bold and Italics
  { tag: t.strong, fontWeight: '600', color: 'var(--color-foreground)' },
  { tag: t.emphasis, fontStyle: 'italic' },
  { tag: t.strikethrough, textDecoration: 'line-through' },

  // Links
  {
    tag: t.link,
    color: '#60a5fa',
    textDecoration: 'underline',
    fontWeight: '500'
  }, // Tailwind blue-400
  { tag: t.url, color: '#9ca3af' },

  // Lists and Quotes
  { tag: t.list, color: 'var(--color-foreground)' },
  {
    tag: t.quote,
    borderLeft: '4px solid #374151',
    paddingLeft: '1em',
    color: '#9ca3af',
    fontStyle: 'italic'
  },

  // Inline Code (Match your ReactMarkdown code override)
  {
    tag: t.monospace,
    backgroundColor: '#2d2d2d',
    color: '#ff7b72',
    padding: '0.125rem 0.375rem',
    borderRadius: '0.375rem',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSize: '0.875em',
    fontWeight: '600'
  },

  // Code Block formatting
  { tag: t.keyword, color: 'var(--color-syn-keyowrd)' },
  { tag: [t.controlKeyword, t.moduleKeyword], color: 'var(--color-syn-control)' },
  {
    tag: [t.name, t.deleted, t.character, t.propertyName, t.macroName],
    color: 'var(--color-syn-variable)'
  },
  {
    tag: [t.function(t.variableName), t.labelName],
    color: 'var(--color-syn-function)'
  },
  {
    tag: [t.color, t.constant(t.name), t.standard(t.name)],
    color: 'var(--color-syn-variable)'
  },
  { tag: [t.definition(t.name), t.separator], color: 'var(--color-syn-text)' },
  {
    tag: [
      t.typeName,
      t.className,
      t.number,
      t.changed,
      t.annotation,
      t.modifier,
      t.self,
      t.namespace
    ],
    color: 'var(--color-syn-number)'
  },
  {
    tag: [t.operator, t.operatorKeyword, t.url, t.escape, t.regexp, t.link, t.special(t.string)],
    color: 'var(--color-syn-text)'
  },
  {
    tag: [t.meta, t.comment],
    color: 'var(--color-syn-comment)',
    fontStyle: 'italic'
  },
  { tag: t.string, color: 'var(--color-syn-string)' },
  { tag: t.punctuation, color: 'var(--color-syn-punctuation)' }
])
