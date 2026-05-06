import type { Element } from 'hast'
import 'katex/dist/katex.min.css'
import { ClassAttributes, HTMLAttributes } from 'react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'

import { Mermaid } from '@/components/editors/MardownEditor/Mermaid'
import React from 'react'

const unifiedSyntaxTheme: { [key: string]: React.CSSProperties } = {
  'code[class*="language-"]': { color: 'var(--color-syn-text)' },
  'pre[class*="language-"]': { color: 'var(--color-syn-text)' },
  comment: { color: 'var(--color-syn-comment)', fontStyle: 'italic' },
  prolog: { color: 'var(--color-syn-comment)', fontStyle: 'italic' },
  doctype: { color: 'var(--color-syn-comment)', fontStyle: 'italic' },
  cdata: { color: 'var(--color-syn-comment)', fontStyle: 'italic' },
  punctuation: { color: 'var(--color-syn-punctuation)' },
  namespace: { opacity: 0.7 },
  property: { color: 'var(--color-syn-variable)' },
  tag: { color: 'var(--color-syn-keyword)' },
  boolean: { color: 'var(--color-syn-control)' },
  number: { color: 'var(--color-syn-number)' },
  constant: { color: 'var(--color-syn-variable)' },
  symbol: { color: 'var(--color-syn-variable)' },
  deleted: { color: 'var(--color-syn-string)' },
  selector: { color: 'var(--color-syn-keyword)' },
  'attr-name': { color: 'var(--color-syn-variable)' },
  string: { color: 'var(--color-syn-string)' },
  char: { color: 'var(--color-syn-string)' },
  builtin: { color: 'var(--color-syn-function)' },
  inserted: { color: 'var(--color-syn-string)' },
  operator: { color: 'var(--color-syn-text)' },
  entity: { color: 'var(--color-syn-text)', cursor: 'help' },
  url: { color: 'var(--color-syn-text)' },
  variable: { color: 'var(--color-syn-variable)' },
  atrule: { color: 'var(--color-syn-control)' },
  'attr-value': { color: 'var(--color-syn-string)' },
  keyword: { color: 'var(--color-syn-keyword)' },
  function: { color: 'var(--color-syn-function)' },
  'class-name': { color: 'var(--color-syn-function)' },
  regex: { color: 'var(--color-syn-string)' },
  important: { color: 'var(--color-syn-control)', fontWeight: 'bold' }
}

export interface MarkdownCodeProps
  extends HTMLAttributes<HTMLElement>, ClassAttributes<HTMLElement> {
  inline?: boolean
  node?: Element
}
export const MarkdownViewerView = ({ content }: { content: string }) => {
  return (
    <div className="grow select-text prose dark:prose-invert min-w-0 h-full min-h-0 max-w-full! overflow-y-auto markdown-preview-container">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          rehypeRaw,
          [
            rehypeKatex,
            {
              output: 'html',
              trust: (context) => ['\\htmlId', '\\href', '\\label'].includes(context.command),
              strict: false,
              throwOnError: false
            }
          ]
        ]}
        components={{
          code({ node, inline, className, children, ref, ...props }: MarkdownCodeProps) {
            const contentString = String(children).replace(/\n$/, '')
            const match = /language-(\w+)/.exec(className || '')
            const language = match ? match[1] : ''

            if (!inline && language === 'mermaid') {
              const chartCode = String(children) //.replace(/\n$/, '')
              const metaString = node?.data?.meta || ''
              const widthMatch = metaString.match(/width=([^\s]+)/)
              const heightMatch = metaString.match(/height=([^\s]+)/)
              const width = widthMatch ? widthMatch[1] : undefined
              const height = heightMatch ? heightMatch[1] : undefined
              return <Mermaid chart={chartCode} width={width} height={height} />
            }

            if (!inline && match) {
              return (
                <div className="my-6 rounded-md overflow-hidden border border-[#404040]">
                  <SyntaxHighlighter
                    {...props}
                    style={unifiedSyntaxTheme}
                    language={language}
                    PreTag="div"
                    customStyle={{ margin: 0, padding: '1rem', background: 'var(--syn-bg)' }}
                    codeTagProps={{ style: { fontSize: '16px' } }}
                  >
                    {contentString}
                  </SyntaxHighlighter>
                </div>
              )
            }

            return (
              <code
                className="bg-[#2d2d2d] text-[#ff7b72] whitespace-pre-wrap rounded px-1.5 py-0.5 text-sm before:content-none after:content-none"
                {...props}
              >
                {children}
              </code>
            )
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
