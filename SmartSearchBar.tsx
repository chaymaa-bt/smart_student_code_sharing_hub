"use client";
import React, { useState } from 'react';
import { Search, Mic } from 'lucide-react';
import { coursesData } from '@/app/courses/data'; // تأكدي أن المسار يعمل بـ @
import Link from 'next/link';

const SmartSearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<{ courseId: string; subId: string; title: string }[]>([]);

  // الدالة التي ستنفذ البحث بمجرد الكتابة
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim().length > 1) {
      const results: { courseId: string; subId: string; title: string }[] = [];
      
      // نمر على البيانات
      Object.keys(coursesData).forEach((courseKey) => {
        const lessons = coursesData[courseKey];
        Object.keys(lessons).forEach((lessonKey) => {
          const lesson = lessons[lessonKey];
          if (lesson.title.toLowerCase().includes(value.toLowerCase())) {
            results.push({
              courseId: courseKey,
              subId: lessonKey,
              title: lesson.title
            });
          }
        });
      });
      setSearchResults(results.slice(0, 8));
    } else {
      setSearchResults([]);
    }
  };

  const handleVoiceSearch = () => {
    alert("Voice search will be enabled here in the future");
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 -mt-10 relative">
      <div className="relative flex items-center bg-white/10 backdrop-blur-xl rounded-full border-2 border-white shadow-lg group focus-within:border-white/80 focus-within:bg-white/15 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,0,0,0.8)]">
        
        <div className="absolute left-4 p-2 rounded-full text-white/50 group-focus-within:text-white transition-colors duration-300 ">
          <Search className="w-6 h-6" />
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch} // نستخدم الدالة الجديدة هنا
          placeholder="Search for programming solutions"
          className="w-full h-12 pl-16 pr-20 bg-transparent text-white placeholder:text-white/40 text-lg font-medium rounded-full focus:outline-none focus:ring-0"
        />

        <button 
          type="button"
          onClick={handleVoiceSearch}
          className="absolute right-3 p-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all duration-300 group-focus-within:text-white"
        >
          <Mic className="w-6 h-6" />
        </button>
      </div>

      {/* قائمة النتائج */}
      {searchResults.length > 0 && (
        <div className="absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[999]">
          {searchResults.map((result, index) => (
            <Link 
              key={index}
              href={`/courses/${result.courseId}?sub=${result.subId}`}
              onClick={() => {
                setSearchTerm('');
                setSearchResults([]);
              }}
              className="flex items-center justify-between p-4 hover:bg-purple-50 transition-colors border-b last:border-0 group/item"
            >
              <div className="flex flex-col">
                <span className="text-xs font-bold text-purple-600 uppercase">
                  {result.courseId}
                </span>
                <span className="text-gray-800 font-medium group-hover/item:text-purple-900">
                  {result.title}
                </span>
              </div>
              <Search className="w-4 h-4 text-gray-300 group-hover/item:text-purple-400" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SmartSearchBar;