'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaRobot, FaCode, FaThumbsUp, FaCommentDots } from 'react-icons/fa'; 
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react'; // مهم جداً لعملية الدخول

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // استخدام NextAuth لتسجيل الدخول
    const result = await signIn('credentials', {
      redirect: false,
      email: formData.email,
      password: formData.password,
    });

    if (result?.ok) {
      router.push('/home'); // التوجيه لصفحة الهوم بعد النجاح
    } else {
      alert("Invalid email or password!");
      setLoading(false);
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 p-6 relative overflow-hidden font-sans text-gray-800">
      
      {/* نفس الدوائر المتحركة في الخلفية */}
      <div className="absolute w-[400px] h-[400px] bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-[-50px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[300px] h-[300px] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 bottom-[-50px] right-[-80px] animate-pulse delay-200"></div>
      
      {/* الأيقونات العائمة */}
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute top-10 left-10 text-white/70 text-4xl"><FaCode /></motion.div>
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="absolute bottom-20 right-10 text-white/70 text-5xl"><FaRobot /></motion.div>

      <motion.form 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="bg-white/30 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/50 w-full max-w-md z-10"
        onSubmit={handleLogin}
      >
        <div className="flex justify-center items-center text-6xl text-purple-700 mb-4 drop-shadow-lg">
          <FaRobot />
        </div>
        <h2 className="text-3xl font-extrabold text-purple-800 mb-2 text-center">Welcome Back! 👋</h2>
        <p className="text-gray-700 text-center mb-8">Login to continue your journey</p>
        
        <div className="space-y-4 mb-8">
          {/* حقل الإيميل */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="email" 
              name="email" 
              className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none focus:ring-4 focus:ring-purple-700/40" 
              placeholder="Email Address" 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* حقل الباسورد */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="password" 
              name="password" 
              className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none focus:ring-4 focus:ring-purple-700/40" 
              placeholder="Password" 
              onChange={handleChange} 
              required 
            />
          </div>
        </div>
        <motion.button 
          type="submit" 
          disabled={loading}
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.98 }} 
          className="w-full p-4 bg-purple-700 text-white rounded-xl font-extrabold shadow-lg"
        >
          {loading ? "Logging in..." : "Login"}
        </motion.button>

        {/* رابط العودة لإنشاء الحساب */}
        <p className="text-center mt-6 text-sm text-gray-700">
          Dont have an account? 
          <span 
            onClick={() => router.push('/')} 
            className="text-purple-900 font-bold cursor-pointer ml-1 hover:underline"
          >
            Sign Up
          </span>
        </p>
      </motion.form>
    </div>
  );
}