import React from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

function MessageBubble({ role, content }) {
  const isUser = role === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div  className={`w-fit max-w-[92vw] md:max-w-[72%]
  px-4 py-2.5 rounded-2xl
  break-words overflow-hidden
  leading-relaxed
        ${isUser
          ? "bg-gradient-to-br from-indigo-400 to-violet-900 text-white rounded-tr-sm"
          : "bg-white/[0.05] border border-white/[0.06] text-slate-200 rounded-tl-sm"
        }`}>

        
        <Markdown>
          {content}
        </Markdown>

      </div>
    </div>
  )
}

export default MessageBubble
