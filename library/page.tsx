"use client";

import Link from 'next/link';
import Image from 'next/image'; 
import React, { useState, useEffect } from 'react'; 
import { Trash2 } from 'lucide-react'; // استيراد أيقونة الحذف
import { useVault } from '@/app/lib/VaultContext';

export default function LibraryPage() {
  const { bookmarks, copyHistory, toggleVault, removeFromHistory } = useVault();
const [currentSlide, setCurrentSlide] = useState(0);
const slides = [
  { id: 1, src: "/slid1.jpg", title: "Trending Opportunities", btn: "Explore Jobs" },
  { id: 2, src: "/slid2.jpg", title: "Top Rated Content", btn: "View Lessons" },
  { id: 3, src: "/slid3.jpg", title: "Developer's Guide", btn: "Boost Career" }
];

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, 7000); // 7 ثوانٍ كما طلبتِ
  return () => clearInterval(timer);
}, [slides.length]);
  return (

    <main className="min-h-screen p-8 text-white" style={{ backgroundImage: "linear-gradient(to bottom right, #A855F7, #F9A8D4, #93C5FD)" }}>
      
      {/* 1. العنوان الرئيسي - ثابت فوق السلايد */}
<div className="w-full flex flex-col items-center justify-center py-6">
  <h1 className="text-7xl md:text-8xl font-[950] uppercase tracking-tighter text-transparent bg-clip-text   bg-gradient-to-br from-black via-purple-600 to-blue-400  drop-shadow-2xl antialiased">
    Library
  </h1>
  
</div>


{/* 2. السلايد المطور - ملء كامل الإطار مع تحسين التموضع */}
<section className="w-full h-80 mb-12 relative overflow-hidden rounded-[3rem] border border-white/10 shadow-2xl">
  {slides.map((slide, index) => (
    <div
      key={slide.id}
      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
        index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
      }`}
    >
      <Image 
        src={slide.src} 
        alt={slide.title} 
        fill
        className={`object-cover transition-transform duration-700 ${
          index === currentSlide ? "scale-105" : "scale-100"
        }`}
        style={{ objectPosition: 'center 20%' }} // 👈 هذا السطر يمنع "الزوم" من قص الرأس أو النصوص المهمة
      />
      
      {/* طبقة التعتيم المحسنة (Overlay) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70 flex flex-col items-center justify-center gap-5">
        <p className="text-white text-[10px] tracking-[0.4em] uppercase font-bold drop-shadow-2xl">
          {slide.title}
        </p>
        
        <button className="bg-white/10 backdrop-blur-xl border border-white/30 px-8 py-3 rounded-full text-white text-sm font-bold flex items-center gap-4 shadow-2xl hover:bg-white/20 transition-all transform hover:scale-105 group/btn">
          {slide.btn}
          <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center text-[10px] group-hover/btn:bg-white group-hover/btn:text-black transition-all font-serif">
            ❯
          </span>
        </button>
      </div>
    </div>
  ))}

  {/* النقاط السفلية (Dots) */}
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
    {slides.map((_, i) => (
      <div 
        key={i} 
        className={`h-1.5 rounded-full transition-all duration-500 ${
          i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/30"
        }`}
      />
    ))}
  </div>
</section>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 2. Saved Lessons Section */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-4xl font-bold flex items-center gap-3 text-black"> Saved Lessons</h2>
          {bookmarks.length > 0 ? bookmarks.map((lesson) => (
            <div key={lesson.id} className="bg-purple-900/40 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-xl hover:bg-white/15 transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-black">{lesson.title}</h3>
                  <p className="text-black/50 text-sm italic">Stored in your personal vault</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-purple-500/30 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-tighter text-purple-900">Lesson</span>
                  {/* زر حذف الدرس */}
                  <button 
                    onClick={() => toggleVault(lesson)}
                    className="text-white/40 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={25} />
                  </button>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <Link href={`/courses/${lesson.id.split('-')[0]}?sub=${lesson.id.split('-')[1]}`} className="text-black/80 hover:text-white text-sm font-medium underline decoration-purple-400 underline-offset-8">
                  Return to Lesson ↗
                </Link>
              </div>
            </div>
          )) : (
            <div className="bg-white/5 border border-dashed border-white/20 p-12 rounded-[2.5rem] text-center text-white/40 italic">
              Your library is empty. Save some lessons to see them here!
            </div>
          )}
        </div>

        {/* 3. Copy History Section */}
        <aside className="lg:col-span-4 space-y-6">
          <h2 className="text-4xl font-bold flex items-center gap-3 text-black">Copy History</h2>
          <div className="bg-black/40 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-6 shadow-2xl space-y-4">
            {copyHistory.length > 0 ? copyHistory.map((item) => (
              <div key={item.id} className="bg-black/90 p-4 rounded-2xl border border-white/5 hover:border-pink-500/30 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] text-pink-300/60 font-mono uppercase tracking-widest">{item.timestamp}</p>
                  {/* زر حذف الكود المنسوخ */}
                  <button 
                    onClick={() => removeFromHistory(item.id)}
                    className="text-white/20 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={20} />
                    </button>
                </div>
                <code className="text-xs text-white/90 block overflow-hidden text-ellipsis whitespace-nowrap bg-black/40 p-2 rounded-lg">
                  {item.code}
                </code>
              </div>
            )) : (
              <p className="text-white/30 text-sm text-center py-4">No code snippets copied yet.</p>
            )}
          </div>
        </aside>

      </div>
    </main>
  );
}