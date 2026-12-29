import React, {useState, useRef, useEffect} from 'react'
import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, MicOff, Paperclip, Plus, Presentation, Send, X, Zap } from 'lucide-react'
// import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, MicOff, Paperclip, Presentation, Send, X, Zap } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import sendMessage from '../features/sendMessage'
import { setMessages, addMessage } from '../redux/messageSlice'
import { createConversation } from '../features/createConversations'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice'
import { updateConversation } from '../features/updateConversation'



function ChatInput() {
  const [value, setValue] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("Auto")
  const {selectedConversation}=useSelector(state=>state.conversation)
  const {messages}=useSelector(state=>state.message)
  const dispatch=useDispatch()
  const [showAgents, setShowAgents] = useState(false)
  const popupRef = useRef(null)
  const fileRef = useRef(null)

// close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowAgents(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSendMessage = async () => {
    let conversation = selectedConversation
    if(!selectedConversation){
      const conv = await createConversation()
      dispatch(setSelectedConversation(conv))
      dispatch(addConversation(conv))
      conversation = conv
    }

    if(conversation.title=="New Chat"){
      const updatedConversation = await updateConversation({id:conversation?._id, title:value.trim()})
      dispatch(setConvTitle({conversationId:conversation?._id, title:value.trim()}))
    }

    const payload = {
      prompt: value.trim(),
      conversationId: conversation?._id,
      agent: selectedAgent.toLowerCase()
    }
    
    dispatch(addMessage({
      role: "user",
      content: value.trim()
    }))
    setValue("")
    const data = await sendMessage(payload)
    // console.log(data.response)
    const answer = data?.answer || data?.response
    
    if ( data ) {
    dispatch(addMessage({ role: "assistant", content: answer, images: data?.images}))
  } else {
    console.log("Assistant reply missing — data was:", data)
  }
    

    

  }

  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto"
    },

    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat"
    },

    {
      id: "coding",
      icon: Code2,
      label: "Coding"
    },

    {
      id: "pdf",
      icon: FileText,
      label: "PDF"
    },

    {
      id: "ppt",
      icon: Presentation,
      label: "PPT"
    },

    {
      id: "vision",
      icon: ImageIcon,
      label: "Vision"
    },

    {
      id: "search",
      icon: Globe,
      label: "Search"
    }

  ]

  return (
    <div className='w-full px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>
        
        
        
        <div >
          <textarea 
          placeholder="Ask anything..."
          onChange={(e) => setValue(e.target.value)}
          value={value}
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={2}
          />
        </div>

        
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1'>

            {/* <input type="file" accept='.pdf,image/*' hidden ref={fileRef} onChange={(e) => {
              const file = e.target.files[0]
              if (file) {
                setSelectedFile(file)
              }
            }} /> */}

            <div className='relative' ref={popupRef} >
              <button
                onClick={() => setShowAgents(!showAgents)}
                className='flex items-center justify-center w-6 h-6 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
                <Plus size={18} />
              </button>

              {showAgents && (
                <div className='absolute bottom-[100%] left-0 mb-2 w-[160px] flex flex-col gap-1 p-1.5 rounded-2xl bg-[#161922] border border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,.5)] z-50'>
                  {agents.map((agent) => {
                    const isActive = selectedAgent === agent.label
                    const Icon = agent.icon
                    return (
                      <div
                        key={agent.id}
                        onClick={() => {
                          setSelectedAgent(agent.label)
                          setShowAgents(false)
                        }}
                        className={`
                          cursor-pointer flex items-center gap-2.5 px-3 py-2.5
                          rounded-xl text-sm font-medium border transition-all
                          ${isActive
                            ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                            : "bg-transparent text-slate-400 border-transparent hover:bg-white/[0.06]"
                          }
                        `}>
                        <Icon size={16} className={isActive ? "text-white" : "text-slate-500"} />
                        {agent.label}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer' onClick={() => fileRef.current.click()}>
              <Paperclip size={16} />
            </button>
            {/* <button onClick={toggleMic}
              className={`flex items-center justify-center w-8 h-8 rounded-lg  transition-all duration-150 cursor-pointer ${listening ?"bg-red-500 text-white":"text-slate-600 hover:bg-white/[0.05]" }`}>
             {listening?<Mic size={16} />:<MicOff size={16}/>} 
            </button> */}
          </div>
          <button
            disabled={!value }
            onClick={handleSendMessage}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${value.trim() ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}>
          <Send size={15} />
        </button>
      </div>
      </div>
    </div>
  )
}

export default ChatInput
