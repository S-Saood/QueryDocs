import React, {useState} from 'react'
import {
  BrainCircuit,  Home as HomeIcon, History, Settings,
  UploadCloud, FileText, Send, ArrowLeft,
  Paperclip, Sparkles
} from "lucide-react";

function Chat() {
  const [messages, setmessages] = useState([])

  return (
    /* CHAT PAGE */
          <div className="max-w-4xl mx-auto h-[90vh] flex flex-col">

            {/* Header */}
            <header className="flex items-center justify-between border-b border-[#E5E7DF] pb-5">

              <div className="flex items-center gap-3">
                <button
                  
                  className="p-2 hover:bg-[#E5F4E9] rounded-lg"
                >
                  <ArrowLeft size={20} />
                </button>

                <div>
                  <h2 className="font-bold text-lg">Document Chat</h2>
                  <p className="text-xs text-gray-400">
                    Ask anything about your document
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#E5F4E9] px-3 py-2 rounded-lg">
                <FileText size={18} className="text-[#087A45]" />
                <span className="text-sm font-medium max-w-32 truncate">
                 Name
                </span>
              </div>

            </header>

            {/* Conversation */}
            <section className="flex-1 overflow-y-auto py-8 space-y-6">

              {messages.length === 0 ? (
                <div className="text-center mt-24">
                  <BrainCircuit
                    size={48}
                    className="mx-auto text-[#087A45]"
                  />
                  <h2 className="text-2xl font-bold mt-5">
                    Your document is ready!
                  </h2>
                  <p className="text-gray-400 mt-2">
                    What would you like to know?
                  </p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div key={index} className="flex justify-end">
                    <div className="bg-[#087A45] text-white p-4 rounded-2xl rounded-br-sm max-w-[80%]">
                      {msg}
                    </div>
                  </div>
                ))
              )}

            </section>

            {/* Input */}
            <div className="bg-white border border-[#E5E7DF] rounded-2xl p-3 flex items-center gap-3 shadow-sm">
              <Paperclip className="text-gray-400" size={20} />

              <input
               
               
                placeholder="Ask a question about your document..."
                className="flex-1 outline-none text-sm min-w-0"
              />

              <button
                
                className="bg-[#087A45] text-white p-3 rounded-xl hover:bg-[#065F38]"
              >
                <Send size={18} />
              </button>

            </div>

            <p className="text-center text-xs text-gray-400 mt-3">
              DocuMind AI can make mistakes. Verify important information.
            </p>

          </div>
  )
}

export default Chat