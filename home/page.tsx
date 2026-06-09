"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import FeatureSlider from "@/components/FeatureSlider";
import SmartSearchBar from "@/components/SmartSearchBar";
import TechCards from "@/components/TechCards";

// --- بيانات المجموعات ---
const devEssentials = [
  { name: 'HTML5', img: '/Html.jpg', color: 'rgba(255, 102, 0, 0.8)', border: 'border-orange-500', href: '/courses/html' },
  { name: 'CSS3', img: '/CSS.jpg', color: 'rgba(0, 122, 255, 0.8)', border: 'border-blue-500', href: '/courses/css' },
  { name: 'JavaScript', img: '/Js.jpg', color: 'rgba(255, 223, 0, 0.8)', border: 'border-yellow-400', href: '/courses/javascript' },
  { name: 'TypeScript', img: '/Ts.jpg', color: 'rgba(6, 167, 27, 0.8)', border: 'border-green-600', href: '/courses/typescript' },
  { name: 'Sass', img: '/Scss.jpg', color: 'rgba(235, 73, 154, 0.8)', border: 'border-pink-500', href: '/courses/sass' },
  { name: 'react', img: '/react.jpg', color: 'rgba(235, 73, 154, 0.8)', border: 'border-pink-500', href: '/courses/react' },
  { name: 'vue', img: '/vue.jpg', color: 'rgba(240, 243, 73, 0.8)', border: 'border-yellow-500', href: '/courses/vue' },
  { name: 'angular', img: '/angular.jpg', color: 'rgba(87, 57, 221, 0.8)', border: 'border-blue-500', href: '/courses/angular' },
  { name: 'svelte', img: '/svelte.jpg', color: 'rgba(245, 57, 11, 0.8)', border: 'border-red-500', href: '/courses/svelte' },
];

const backendData = [
  { name: 'PHP', img: '/php1.jpg', color: 'rgba(63, 4, 63, 0.8)', border: 'border-purple-400', href: '/courses/php' },
  { name: 'Node.js', img: '/node.jpg', color: 'rgba(56, 153, 62, 0.8)', border: 'border-green-600', href: '/courses/node' },
  { name: 'laravel', img: '/laravel.jpg', color: 'rgba(243, 24, 8, 0.8)', border: 'border-red-600', href: '/courses/node' },
  { name: 'express.js', img: '/express.jpg', color: 'rgba(63, 5, 97, 0.8)', border: 'border-dark purple-900', href: '/courses/node' },
  { name: ' Spring Boot', img: '/pring.jpg', color: 'rgba(8, 163, 34, 0.8)', border: 'border-green-500', href: '/courses/sass' },
  { name: 'Django', img: '/django.jpg', color: 'rgba(32, 8, 136, 0.8)', border: 'border-blue-700', href: '/courses/sass' },

];

const multi = [
  { name: 'Python', img: '/php.jpg', color: 'rgba(68, 3, 77, 0.8)', border: 'border-dark purple-500', href: '/courses/python' },
  { name: 'Java', img: '/javaa.jpg', color: 'rgba(83, 46, 3, 0.8)', border: 'border-brown-600', href: '/courses/java' },
  { name: 'C#', img: '/abc.jpg', color: 'rgba(99, 2, 55, 0.8)', border: 'border-dark purple-600', href: '/courses/c#' },
  { name: 'ruby', img: '/ruby.jpg', color: 'rgba(234, 45, 46, 0.8)', border: 'border-red-600', href: '/courses/ruby' },
  { name: 'golang', img: '/go.jpg', color: 'rgba(29, 7, 226, 0.8)', border: 'border-blue-600', href: '/courses/golang' },
  { name: 'rust', img: '/rust.jpg', color: 'rgba(234, 45, 46, 0.8)', border: 'border-red-600', href: '/courses/rust' },


];
const mobile = [
  { name: 'kotlin', img: '/kotlin.jpg', color: 'rgba(48, 105, 152, 0.8)', border: 'border-purple-700', href: '/courses/kotlin' },
    { name: 'swift', img: '/swift.jpg', color: 'rgba(83, 46, 3, 0.8)', border: 'border-brown-700', href: '/courses/java' },
  { name: 'dart', img: '/dart.jpg', color: 'rgba(9, 147, 211, 0.8)', border: 'border-blue-700', href: '/courses/c#' },
  { name: 'flutter', img: '/flutter.jpg', color: 'rgba(51, 2, 58, 0.8)', border: 'border-dark purple-600', href: '/courses/ruby' },
  { name: 'react native', img: '/reactNative.jpg', color: 'rgba(11, 99, 105, 0.8)', border: 'border-dark blue-600', href: '/courses/golang' },
  { name: 'lonic', img: '/lonic.jpg', color: 'rgba(48, 5, 61, 0.8)', border: 'border-dark purple-900', href: '/courses/rust' },

];

const sys = [
  { name: 'c', img: '/c.jpg', color: 'rgba(48, 105, 152, 0.8)', border: 'border-blue-500', href: '/courses/c' },
  { name: 'c++', img: '/cc.jpg', color: 'rgba(83, 46, 3, 0.8)', border: 'border-green-600', href: '/courses/cpp' },
];
const bdd = [
  { name: 'mysql', img: '/mysql.jpg', color: 'rgba(255, 102, 0, 0.8)', border: 'border-blue-500', href: '/courses/mysql' },
  { name: 'sql server', img: '/sqlserver.jpg', color: 'rgba(0, 122, 255, 0.8)', border: 'border-red-500', href: '/courses/css' },
  { name: 'postgresql', img: '/postgresql.jpg', color: 'rgba(255, 223, 0, 0.8)', border: 'border-dark purple-400', href: '/courses/javascript' },
  { name: 'mongodb', img: '/mongodb.jpg', color: 'rgba(6, 167, 27, 0.8)', border: 'border-green-600', href: '/courses/mongodb' },
  { name: 'doc', img: '/doc.jpg', color: 'rgba(235, 73, 154, 0.8)', border: 'border-purple-500', href: '/courses/sass' },
  { name: 'redis', img: '/redis.jpg', color: 'rgba(235, 73, 154, 0.8)', border: 'border-brown-500', href: '/courses/react' },
  { name: 'fire', img: '/fire.jpg', color: 'rgba(240, 243, 73, 0.8)', border: 'border-blue-500', href: '/courses/vue' },];

export default function HomePage() {
  return (
    <main className="min-h-screen  bg-gradient-to-br from-purple-500 via-pink-300 to-blue-300 text-white p-6 pb-20">
      
    
      {/* البحث والسلايدر */}
      <div className="relative z-20 mt-12"><SmartSearchBar /></div>
      <div className="-mt-12 mt-4"><FeatureSlider /></div>

<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -15, 0] }}
  viewport={{ once: true, amount: 0.1 }} // amount لضمان استجابة الاختفاء عند التمرير
  transition={{ 
    // حركة العوم المستمرة
    y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay:4},
    
    // إعدادات الظهور والاختفاء
    opacity: { 
      type: "tween",
      duration: 0.3, // يظهر بسرعة (أقل من نصف ثانية)
    },
    x: { duration: 0.5 }
  }}
  // لجعل الاختفاء "يطول" نستخدم exit إذا كان المود داخل AnimatePresence
  // أو نعتمد على أن whileInView سيعود للحالة الابتدائية (initial)
  className="absolute top-10 left-[-30px] z-50 pointer-events-none w-90 h-70"
>
  <Image
    src="/robot2-removebg-preview.png"
    alt="Floating Robot"
    fill
    className="object-contain
    mix-blend-multiply" 
  style={{ filter: "contrast(1.1) brightness(1.1)" }} // اختياري لتحسين المظهر
  />
</motion.div>
      {/* حاوية الأقسام الرئيسية */}
      <div className="mt-20 flex flex-col gap-[150px]">
      
        {/* 1. قسم Dev Essentials */}
        <section className="relative mb-[100px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
              Frontend
            </h2>
            <div className="w-50 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={devEssentials} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-5 right-[-30px] z-50 pointer-events-none w-64 h-64"
>
            <Image
              src="/robot4-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>
</div>


        {/* 2. قسم Backend */}
       
<section className="relative mb-[110px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
              Backend
            </h2>
            <div className="w-50 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={backendData} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-1 left-[-40px] z-50 pointer-events-none w-64 h-64"
>
            <Image
              src="/robot7-removebg-preview-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>




        {/* 3. قسم multi-pyrpose */}
       

<section className="relative mb-[110px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
              Core & versatile languages
            </h2>
            <div className="w-160 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={multi} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-[-10px] right-[-50px] z-50 pointer-events-none w-40 h-45"
>
            <Image
              src="/rb-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>

   {/* 3. قسم Mobile */}
<section className="relative mb-[110px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
              Mobile
            </h2>
            <div className="w-60 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={mobile} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-1 left-[-30px] z-50 pointer-events-none w-40 h-45"
>
            <Image
              src="/robot6-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>



 {/* 3. قسم BDD */}
<section className="relative mb-[110px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
            Databases
            </h2>
            <div className="w-60 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={bdd} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-[-50px] right-[10px] z-50 pointer-events-none w-35 h-20"
>
            <Image
              src="/robot8-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}  
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>

 {/* 3. قسم sys programming */}
<section className="relative mb-[110px]"> {/* أضفنا relative هنا ليصبح هو مرجع الروبوت */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-5xl font-[900] text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 uppercase tracking-tighter text-center py-6 drop-shadow-sm">
             systems programming
            </h2>
            <div className="w-60 h-1 bg-black mx-auto mt-2 rounded-full opacity-20"></div>
          </div>
          
          <TechCards data={sys} />

          {/* الروبوت العائم - الآن سيتموضّع بالنسبة لهذا القسم فقط */}
          <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  animate={{ y: [0, -20, 0] }}
  
  // التعديل السحري: بمجرد أن يظهر مرة واحدة، سيبقى ظاهراً ولن يختفي حتى لو نزلت بالصفحة
  viewport={{ once: true, amount: 0.1 }} 

  transition={{ 
    // حركة العوم المستمرة تجعل الروبوت حياً طوال الوقت
    y: { 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut" 
    },
    // الظهور الأولي يكون سريعاً جداً لكي لا يفوته المستخدم
    opacity: { duration: 0.4 },
    x: { duration: 0.4 }
  }}
  className="absolute top-1 left-[50px] z-50 pointer-events-none w-35 h-40"
>
            <Image
              src="/robot9-removebg-preview.png"
              alt="AI Assistant Robot"
              width={220}  
              height={220}
              className="object-contain drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            />
          </motion.div>
        </section>



     
     
    </main>
    
    );
}