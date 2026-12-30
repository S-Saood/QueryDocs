import React from 'react'
import {
  BrainCircuit, Home as HomeIcon, History, Settings,
  UploadCloud, FileText, Send, ArrowLeft,
  Paperclip, Sparkles
} from "lucide-react";



function Home() {
  return (
    <div className="max-w-3xl mx-auto mt-16 md:mt-24 text-center">

            <div className="inline-flex p-4 rounded-2xl bg-[#E5F4E9] mb-6">
              <BrainCircuit size={42} className="text-[#087A45]" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Your Documents.
              <span className="text-[#087A45]"> Your Knowledge.</span>
            </h1>

            <p className="text-gray-500 mt-5 text-lg">
              Upload a document and start asking questions.
            </p>

            {/* Upload Box */}
            <label className="mt-12 block border-2 border-dashed border-[#A7D9B8] bg-white rounded-3xl p-12 cursor-pointer hover:border-[#087A45] hover:bg-[#F5FBF5] transition">

              <UploadCloud
                size={48}
                className="mx-auto text-[#087A45]"
              />

              <h2 className="text-xl font-semibold mt-5">
                Drag & drop your document
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                or click below to browse files
              </p>

              <span className="inline-block mt-6 bg-[#087A45] text-white px-7 py-3 rounded-xl font-medium">
                Choose File
              </span>

              <input
                type="file"
                accept=".pdf,.docx,.txt"
                className="hidden"
              />

              <p className="text-xs text-gray-400 mt-5">
                Supports PDF, DOCX and TXT
              </p>
            </label>

          </div>
  )
}

export default Home