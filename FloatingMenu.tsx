"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Users, Sparkles,FolderOpen,Terminal, Menu, X } from 'lucide-react';
import Link from 'next/link';

const FloatingMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  // تعريف الأزرار والروابط التي ستنتقلين إليها
  const menuItems = [
    { icon: <Home size={22} color="black"/>, label: "Codepath", path: "/home", color: "from-blue-300/80 to-pink-700/80", angle: 70 },
    { icon: <Users size={22}  color="black"/>, label: "Feed", path: "/feed",color: "from-pink-400/80 to-gray-200/80" , angle: 100 },
    { icon: <Sparkles size={22}  color="black" />, label: "AI Code", path: "/Ai", color: "from-purple-500/80 to-pink-400/80", angle: 130 },
    { icon: <Terminal size={22} color="black"/>, label: "Compiler", path: "/compiler", color: "from-[#A855F7]/80 to-[#93C5FD]/80", angle: 160 },
    { icon: <FolderOpen size={22}  color="black"/>, label: "Library", path: "/library", color: "from-blue-500/80 to-purple-400/80", angle: 190 },
 
  ];

  return (
    /* fixed: تجعل الزر يلاحقكِ عند النزول لأسفل الصفحة */
    <div className="fixed top-6 right-6 z-[9999]">
      
      {/* الزر الرئيسي (الدائرة الكبيرة) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl z-50 relative transition-all duration-300 ${
          isOpen ? 'bg-rose-400 rotate-90' : 'bg-gradient-to-tr from-indigo-600 to-purple-400'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={30} /> : <Menu size={30} />}
      </motion.button>

      {/* الأزرار الفرعية التي تظهر عند الضغط */}
      <AnimatePresence>
        {isOpen && (
          <>
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  // حسابات الزوايا لتوزيع الأزرار بشكل نصف دائري
                  x: Math.cos((item.angle * Math.PI) / 180) * 110, 
                  y: Math.sin((item.angle * Math.PI) / 180) * 110 
                }}
                exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                transition={{ 
                  delay: index * 0.05, 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 20 
                }}
                className="absolute top-0 left-0"
              >
                <Link href={item.path} className="flex flex-col items-center group relative">
                  {/* الدائرة الصغيرة لكل أيقونة */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg backdrop-blur-md border border-white/30 hover:ring-4 ring-white/20 transition-all`}>                   {item.icon}
                  </div>
                  
                  {/* التسمية (Label) تظهر عند وضع الماوس فوق الزر */}
                  <span className="absolute -bottom-8 whitespace-nowrap text-[11px] font-bold text-white bg-gray-800/80 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingMenu;