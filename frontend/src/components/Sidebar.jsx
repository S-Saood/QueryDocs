import React from 'react'
import {
  BrainCircuit, Home as HomeIcon, History, Settings,
  UploadCloud, FileText, Send, ArrowLeft,
  Paperclip, Sparkles
} from "lucide-react";


function Sidebar() {
  return (
      <aside className="w-64 bg-[#073B2B] text-white p-6 hidden md:flex flex-col">

        <div className="flex items-center gap-2 text-2xl font-bold mb-14">
          <BrainCircuit className="text-[#A7E8BC]" size={30} />
          DocuMind
        </div>

        <nav className="space-y-3">
          <button
           
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#087A45]"
          >
            <HomeIcon size={19} /> Home
          </button>

          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10">
            <History size={19} /> History
          </button>

          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10">
            <Settings size={19} /> Settings
          </button>
        </nav>

        <div className="mt-auto bg-white/10 rounded-xl p-4">
          <Sparkles className="text-[#A7E8BC] mb-2" />
          <p className="font-semibold text-sm">Powered by AI</p>
          <p className="text-xs text-white/60 mt-1">
            Turn your documents into knowledge.
          </p>
        </div>
      </aside>
  )
}

export default Sidebar