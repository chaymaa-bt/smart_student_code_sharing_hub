
'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock, FaCreditCard, FaPaypal, FaGooglePay, FaRobot, FaCode, FaThumbsUp, FaCommentDots } from 'react-icons/fa'; 
import { useRouter } from 'next/navigation';
export default function SignupPage() {
  const router = useRouter();
const [formData, setFormData] = useState({
            
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    subscriptionDuration: '15_days'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

  const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registration successful!");
      router.push('/home');
    } else {
      alert("Error: " + data.error);
    }
  } catch (error: unknown) {
    alert("Failed to connect to the server");
  }
};

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 p-6 relative overflow-hidden font-sans">
      <div className="absolute w-[400px] h-[400px] bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-[-50px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[300px] h-[300px] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 bottom-[-50px] right-[-80px] animate-pulse delay-200"></div>
      
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute top-10 left-10 text-white/70 text-4xl"><FaCode /></motion.div>
      <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="absolute top-20 right-20 text-white/70 text-3xl"><FaCommentDots /></motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 }} className="absolute bottom-10 left-40 text-white/70 text-2xl"><FaThumbsUp /></motion.div>
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.1 }} className="absolute bottom-20 right-10 text-white/70 text-5xl"><FaRobot /></motion.div>

      <motion.form 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="bg-white/30 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/50 w-full max-w-md z-10 text-gray-800"
        onSubmit={handleSignup}
      >

<div className="text-center mb-4">
    <button 
      type="button" 
      onClick={() => router.push('/login')} 
      className="text-purple-800 hover:text-purple-600 transition-colors font-medium text-sm border-b border-purple-800/30 pb-1"
    >
      Already a member? Login
    </button>
  </div>





             <div className="flex justify-center items-center text-6xl text-purple-700 mb-4 drop-shadow-[0_0_10px_rgba(128,0,128,0.7)]">
  <FaCode />
</div>
        <h2 className="text-3xl font-extrabold text-purple-800 mb-2 text-center">Code Smarter, Learn Faster ✨</h2>
        <p className="text-gray-700 text-center mb-8">Learn programming with the community</p>
        
        <div className="relative mb-4">
  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
  <input 
    type="text" 
    name="fullName" 
       className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none transition-all duration-300 focus:ring-4  focus:ring-purple-700/40  focus:border-purple-500 " 
    placeholder="Full Name" 
    value={formData.fullName} 
    onChange={handleChange} 
    required 
  />
</div>
<div className="relative mb-4">
  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
  <input 
    type="email" 
    name="email" 
    className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none transition-all duration-300 focus:ring-4 focus:ring-purple-700/40 focus:border-purple-500" 
    placeholder="Email Address" 
    value={formData.email} 
    onChange={handleChange} 
    required 
  />
</div>

<div className="relative mb-4">
  {/* The icon has been changed to a lock */}
  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
  
  <input 
    type="password" 
    name="password" 
    className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none transition-all duration-300 focus:ring-4  focus:ring-purple-700/40  focus:border-purple-500 " 
    placeholder="Password" 
    value={formData.password} 
    onChange={handleChange} 
    required 
  />
</div>
        
        <div className="relative mb-4">
  {/* The icon has been changed to a lock */}
  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
  <input 
    type="password" 
    name="confirmPassword" 
    className="w-full p-3 pl-10 rounded-xl bg-white/60 border border-white/40 outline-none transition-all duration-300 focus:ring-4  focus:ring-purple-700/40  focus:border-purple-500 " 
    value={formData.confirmPassword} 
    placeholder="confirmPassword"
    onChange={handleChange} 
    required 
  />
</div>
      
        <div className="mb-6">
          <label className="block ! text-gray-700 text-sm font-bold mb-2 tracking-wide">Subscription Duration:</label>
         
<select name="subscriptionDuration" className="w-full p-3 rounded-xl  bg-white/70 border border-white/40 outline-none  focus:ring-4  focus:ring-purple-700/40" value={formData.subscriptionDuration} onChange={handleChange}>
 
            <option value="15_days">15 Days - $5</option>
            <option value="1_month">1 Month - $9</option>
            <option value="3_months">3 Months - $25</option>
          </select>
        </div>

      
<p className="text-gray-700 text-sm mb-3 font-semibold">Pay with:</p>
<div className="flex gap-3 mb-6">
  <a 
  href="https://buy.stripe.com" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex-1 p-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-xl shadow-md hover:scale-105 transition-transform flex justify-center items-center"
>
  <FaCreditCard size={20} />
</a>
  <a 
  href="https://www.paypal.com/checkoutnow?business=YOUR_PAYPAL_LINK_HERE" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex-1 p-3 bg-blue-600 text-white rounded-xl shadow-md hover:scale-105 transition-transform flex justify-center items-center"
>
  <FaPaypal size={20} />
</a>
  <a 
  href="https://pay.google.com/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex-1 p-3 bg-green-500 text-white rounded-xl shadow-md hover:scale-105 transition-transform flex justify-center items-center"
>
  <FaGooglePay size={20} />
</a>
</div>


  <motion.button 
    type="submit" 
    whileHover={{ scale: 1.02 }} 
    whileTap={{ scale: 0.98 }} 
    className="w-full p-4 bg-purple-700 text-white rounded-xl font-extrabold shadow-lg"
  >
    Sign Up
  </motion.button>
</motion.form>
</div>
  );
} 
