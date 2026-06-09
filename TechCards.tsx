"use client"; 
import { motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

interface TechItem {
  name: string;
  img: string;
  color: string;
  border: string;
  href: string;
  size?: 'small' | 'large';
}

// 1. جعلنا المكون يستقبل data بدلاً من استخدام قائمة ثابتة
const TechCards = ({ data }: { data: TechItem[] }) => {
  
  return (
  <div className={data.length <= 4
  ? "grid grid-cols-4 gap-15 p-10 max-w-6xl mx-auto" 
  : "flex overflow-x-auto gap-15 p-10 no-scrollbar scroll-smooth snap-x snap-mandatory mask-fade"
}>
      {/* 2. نستخدم data.map بدلاً من techData.map */}
      {data.map((tech, index) => (
        <motion.div
  key={index}
  initial={{ opacity: 0, y: 30 }} // يبدأ مخفي ومنخفض
  whileInView={{ opacity: 1, y: 0 }} // يظهر ويرتفع عند التمرير
  viewport={{ once: true, amount: 0.3 }} // يحدث مرة واحدة عند رؤية 30% من البطاقة
  transition={{ 
    duration: 0.5, 
    delay: index * 0.1, // هذا هو "التسلسل" (أهم جزء)
    ease: "easeOut" 
  }}
  className={data.length > 4 ? "snap-center shrink-0" : ""}
>
  {/* هنا يوضع الـ Link والبطاقة */}
        <Link href={tech.href} key={index} className="snap-center shrink-0">
          <div 
            className={`relative group cursor-pointer rounded-2xl border-2 ${tech.border} p-0 overflow-hidden w-40 h-50 bg-white/5 backdrop-blur-lg transition-all duration-500 hover:scale-110 hover:-translate-y-2`}
                      style={{ boxShadow: `0 0 100px ${tech.color}` }}
          >
            {/* زر القلب */}

              <Image 
                src={tech.img} 
                    alt={tech.name}
                fill                  
               className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
             
           
            
            {/* تأثير التوهج عند التحويم */}
            <div 
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity z-0"
              style={{ backgroundColor: tech.color }}
            />
          </div>
        </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default TechCards;