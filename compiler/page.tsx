"use client";

import React, { useState } from 'react';
import { Play, RotateCcw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// تعريف نوع البيانات للمحرر لتجنب استخدام any
interface CompilerState {
  html: string;
  css: string;
  js: string;
}

export default function CompilerPage() {
    const [srcDoc, setSrcDoc] = useState<string>("");
  const [code, setCode] = useState<CompilerState>({
    html: "\n<div class='card'>\n  <h1>Hello Chayma!</h1>\n  <p>Start coding to see magic.</p>\n</div>",
    css: "/* Write your CSS here */\nbody { background: #0f172a; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; }\n.card { padding: 2rem; border-radius: 1rem; background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); text-align: center; }",
    js: "// Write your JS here\nconsole.log('Compiler is ready!');"
  });

  const [activeTab, setActiveTab] = useState<string>("html");
const runCode = () => {
  const combined = `
    <html>
      <style>${code.css}</style>
      <body>
        ${code.html}
        <script>${code.js}</script>
      </body>
    </html>
  `;
  setSrcDoc(combined);
};
  return (
    <main className="min-h-screen bg-[#050505] text-white p-4 md:p-8 font-sans">
      
      {/* Header Section - الجزء العلوي مع أزرار التحكم */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-21 gap-4 pr-50">
        <div className="flex items-center gap-4">
          <Link href="/library" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-[#A855F7] via-[#F9A8D4] to-[#93C5FD] bg-clip-text text-transparent">
              MINI COMPILER
            </h1>
            <p className="text-xs text-white/40 tracking-[0.2em] uppercase">Test your ideas in real-time</p>
          </div>
        </div>

        {/* Action Buttons - أزرار عصرية غير تقليدية */}
        <div className="flex items-center gap-3 ">
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium">
            <RotateCcw size={16} /> Reset
          </button>
          <button onClick={runCode} className="flex items-center gap-2 px-8 py-2.5 rounded-full bg-gradient-to-r from-[#A855F7] via-[#F9A8D4] to-[#93C5FD] text-black font-bold text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 transition-all">
            <Play size={16} fill="black" /> RUN CODE
          </button>
        </div>
      </div>

      {/* Compiler Main Container - الحاوية الرئيسية المنقسمة */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 h-[70vh]">
        
        {/* Left Side: Editor Section - جهة محرر الكود */}
        <div className="flex flex-col rounded-[2.5rem] bg-white/5 border border-white/10 overflow-hidden backdrop-blur-md">
          {/* Tabs - تبويبات اللغات */}
          <div className="flex bg-black/20 p-2 gap-2">
            {['html', 'css', 'js'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                  activeTab === tab 
                  ? "bg-gradient-to-r from-[#A855F7] via-[#F9A8D4] to-[#93C5FD] text-black" 
                  : "text-white/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Textarea Area - منطقة الكتابة (سنطورها في الخطوة القادمة) */}
          <textarea
            className="flex-1 bg-transparent p-6 font-mono text-sm outline-none resize-none text-white/80 leading-relaxed"
            value={activeTab === 'html' ? code.html : activeTab === 'css' ? code.css : code.js}
            onChange={(e) => {
              const val = e.target.value;
              setCode(prev => ({ ...prev, [activeTab]: val }));
            }}
            spellCheck="false"
          />
        </div>
        {/* Right Side: Preview Section - جهة عرض النتيجة */}
       <div className="flex flex-col rounded-[2.5rem] bg-white border border-white/10 overflow-hidden shadow-2xl">
  <div className="bg-[#f1f5f9] px-6 py-3 flex items-center gap-2 border-b">
    <div className="flex gap-1.5">
      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
    </div>
    <span className="text-[10px] text-slate-400 font-bold ml-4 uppercase tracking-widest">Live Preview</span>
  </div>
  
  <div className="flex-1 bg-white relative">
    {/* تم استبدال الأيقونة بالـ iframe لعرض النتائج حياً */}
    <iframe
      srcDoc={srcDoc}
      title="output"
      sandbox="allow-scripts"
      className="w-full h-full border-none"
    />
  </div>
</div>

      </div>
    </main>
  );
}