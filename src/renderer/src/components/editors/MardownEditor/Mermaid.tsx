import { useTheme } from '@/components/ThemeProvider'
import mermaid from 'mermaid'
import React, { useEffect, useRef } from 'react'

// Initialize mermaid with a dark theme to match our app!

type MermaidProps = {
  chart: string
  width?: string
  height?: string
}

export const Mermaid: React.FC<MermaidProps> = ({ chart, width = '100%', height = 'auto' }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    let isMounted = true

    if (containerRef.current && chart) {
      const renderChart = async () => {
        try {
          mermaid.initialize({
            startOnLoad: false,
            theme: theme === 'dark' ? 'dark' : 'default',
            securityLevel: 'loose',
            fontFamily: 'inherit',
            flowchart: {
              wrappingWidth: 200,
              htmlLabels: true,
              useMaxWidth: false,
              curve: 'basis',
              subGraphTitleMargin: { top: 10, bottom: 10 }
            }
          })

          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`
          containerRef.current!.innerHTML = ''
          const { svg } = await mermaid.render(id, chart)

          if (isMounted && containerRef.current) {
            containerRef.current.innerHTML = svg
            const svgElement = containerRef.current.querySelector('svg')
            if (svgElement) {
              svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet')
            }
          }
        } catch (error) {
          console.error('Mermaid error:', error)
        }
      }
      renderChart()
    }
  }, [chart, theme])

  return (
    <div className="w-full min-w-0 overflow-x-auto py-4 flex justify-center">
      <div
        ref={containerRef}
        className="[&>svg]:max-w-full [&_foreignObject]:overflow-visible flex justify-center mermaid-viewer "
        style={{ width: width, height: height, maxWidth: '100%' }}
      />
    </div>
  )
}
