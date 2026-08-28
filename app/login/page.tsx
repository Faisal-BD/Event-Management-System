'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:3000/auth/login', formData);

      const token = res.data.access_token || res.data.token;
      const role = res.data.role || (res.data.user && res.data.user.role);

      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('role', role || 'user');

        
        if (role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          router.push('/events');
        }
      } else {
        setError('Token not found. Please try again.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    }
  };

  const inputClass = "w-full p-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 focus:bg-white/10 outline-none text-white text-sm transition-all backdrop-blur-md";

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">

      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] bg-blue-900/10 blur-[80px] rounded-full pointer-events-none z-0" />

      <nav className="absolute top-8 right-10 z-20">
        <p
          onClick={() => router.push('/')}
          className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white cursor-pointer transition-all flex items-center gap-2"
        >
          <span className="text-blue-500 text-lg">←</span> Home
        </p>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-md w-full bg-white/[0.03] backdrop-blur-2xl p-12 rounded-[3.5rem] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)]"
      >
        <div className="text-center mb-10">
          <div className="text-xl font-black uppercase tracking-tighter italic mb-2 text-white">
            Event<span className="text-blue-500">Master</span>
          </div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white leading-none">Login</h2>
          <p className="text-[9px] text-gray-500 uppercase tracking-[0.3em] mt-3 font-bold">Welcome back, Captain!</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <input
            type="email"
            placeholder="Email Address"
            required
            className={inputClass}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <input
            type="password"
            placeholder="Password"
            required
            className={inputClass}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />

          {error && (
            <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest text-center">
              ⚠ {error}
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(37, 99, 235, 0.5)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-lg hover:bg-blue-500 transition-all uppercase text-xs tracking-widest mt-4"
          >
            Sign In
          </motion.button>
        </form>

        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">
            New here?
            <span
              onClick={() => router.push('/register')}
              className="text-blue-500 ml-2 cursor-pointer hover:text-blue-400 transition-colors underline underline-offset-4"
            >
              Create Account
            </span>
          </p>
        </div>
      </motion.div>

     
    </div>
  );
}
