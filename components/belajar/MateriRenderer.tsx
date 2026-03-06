'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MateriRendererProps {
  content: string
}

export function MateriRenderer({ content }: MateriRendererProps) {
  return (
    <div className="prose-meducation">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl font-display font-900 text-[#2d3561] mt-8 mb-4 first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl font-display font-800 text-[#2d3561] mt-6 mb-3">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg font-bold text-[#2d3561] mt-5 mb-2">{children}</h3>
          ),
          p: ({ children }) => (
            <p className="text-[#2d3561] leading-relaxed mb-4">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 mb-4 pl-0">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="space-y-2 mb-4 list-decimal pl-5">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="flex items-start gap-2 text-[#2d3561]">
              <span className="text-[#4f80ff] mt-1 shrink-0">•</span>
              <span>{children}</span>
            </li>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-[#2d3561]">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[#4f80ff]">{children}</em>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#4f80ff] bg-[#e8eeff] rounded-r-xl pl-4 py-3 pr-4 my-4 text-[#2d3561]">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="bg-[#f0f4ff] text-[#4f80ff] px-2 py-0.5 rounded-lg text-sm font-mono">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse rounded-xl overflow-hidden text-sm">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-[#e8eeff] text-[#4f80ff] font-bold px-4 py-2 text-left border border-[#dde3f8]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-2 text-[#2d3561] border border-[#dde3f8]">{children}</td>
          ),
          hr: () => <hr className="border-[#dde3f8] my-6" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
