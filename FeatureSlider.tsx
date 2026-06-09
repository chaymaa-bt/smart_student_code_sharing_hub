"use client";
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import {  ChevronRight, } from 'lucide-react';


const FeatureSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
   {
  id: 1,
  tag: "",           // نص فارغ لن يظهر
  title: "",         // نص فارغ لن يظهر
  description: "",   // نص فارغ لن يظهر
  buttonText: "",    // نص فارغ لن يظهر
  backgroundImage: "/web5.jpg", // صورتك الترحيبية
  gradient: "from-transparent to-transparent" // إزالة أي تظليل ملون فوق الصورة
},
    {
      id: 2,
      tag: "Trending Code",
      title: "Hospital Management System",
      description: "Discover the most downloaded and used Java code by your peers today.",
      buttonText: "View Code",
      gradient: "from-purple/60 via-blue/40 to-transparent",
      backgroundImage: "/java.jpg"
    },
    {
      id: 3,
      tag: "Daily Challenge",
      title: "One-Line Sort Function?",
      description: "Can you write a function to sort an array using Python in just one line?",
      buttonText: "Start Challenge",
      backgroundImage: "/pyton.jpg" 
    },
    {
      id: 4,
      tag: "Tech News",
      title: "Java 22 is Officially Out",
      description: "Explore the new features and how they will change the way you write code.",
      buttonText: "Read More",
      gradient: "from-purple-900/40 via-white/40 to-transparent",
      backgroundImage: "/jdk.jpg"
    },
    {
      id: 5,
      tag: "Coding Tip",
      title: "Use StringBuilder",
      description: "Learn why StringBuilder is 10x faster than String for large operations.",
      buttonText: "Learn More",
      backgroundImage: "/trip.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full max-w-6xl mx-auto h-[400px] overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl group">    
      
      {/* Slide Content */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out flex items-center p-8 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />

          {/* Background Image */}
          {slide.backgroundImage && (
            <div className="absolute inset-0 -z-10 opacity-80">
              <Image
                src={slide.backgroundImage}
                alt={slide.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          )}

          {/* Left Side: Content (الآن بدون دائرة وبنفس أحجامك) */}
          <div className="flex-1 space-y-6 z-10 text-left px-10">
            <span className="px-3 py-1 text-[15px] font-bold uppercase tracking-widest bg-white/10 text-white/80 rounded-full border border-white/5">
              {slide.tag}
            </span>
            <h2 className="text-7xl md:text-3xl font-bold text-white tracking-tight">
              {slide.title}
            </h2>
            <p className="text-zinc-900 text-sm md:text-base max-w-md leading-relaxed font-semibold">
              {slide.description}
            </p>
            {/* 1. أضيفي هذا الشرط في البداية */}
{slide.buttonText && (
  <button className="mt-4 flex items-center gap-2 px-6 py-2.5 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-all active:scale-95 text-sm">
    {slide.buttonText}
    <ChevronRight className="w-4 h-4" />
  </button>
)}
{/* 2. ولا تنسي إغلاق القوس في النهاية */}
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-8 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeatureSlider;