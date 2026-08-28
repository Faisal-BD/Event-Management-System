'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:3000/auth/register', formData);
      alert("Registration Successful! Please login.");
      router.push('/login');
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration Failed. Use a different email.");
    }
  };

  const inputClass = "w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 focus:bg-white/10 outline-none text-white text-sm transition-all backdrop-blur-md";

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">
      
      <nav className="absolute top-8 right-10 z-20">
        <p 
          onClick={() => router.push('/')}
          className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white cursor-pointer transition-all flex items-center gap-2"
        >
          <span className="text-blue-500 text-lg">←</span> Back to Home
        </p>
      </nav>

      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="relative z-10 max-w-md w-full bg-white/[0.03] backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="text-center mb-10">
          <div className="text-xl font-black uppercase tracking-tighter italic mb-2 text-white">
            Event<span className="text-blue-500">Master</span>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-white">Create Account</h2>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <input type="text" placeholder="Full Name" required className={inputClass} onChange={e => setFormData({...formData, name: e.target.value})} />
          <input type="email" placeholder="Email Address" required className={inputClass} onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" required className={inputClass} onChange={e => setFormData({...formData, password: e.target.value})} />
          <select className={`${inputClass} appearance-none cursor-pointer`} onChange={e => setFormData({...formData, role: e.target.value})}>
            <option value="user" className="bg-[#111]">Join as User</option>
            <option value="admin" className="bg-[#111]">Join as Admin</option>
          </select>

          <motion.button 
            whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(37, 99, 235, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-lg hover:bg-blue-500 transition-all uppercase text-xs tracking-widest mt-4"
          >
            Register Now
          </motion.button>
        </form>

        <p className="mt-10 text-center text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">
          Already registered? 
          <span onClick={() => router.push('/login')} className="text-blue-500 ml-2 cursor-pointer hover:text-blue-400 transition-colors underline underline-offset-4">
            Login
          </span>
        </p>
      </motion.div>

  
    </div>
  );
}