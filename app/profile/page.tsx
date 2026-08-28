'use client';
import { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { motion } from 'framer-motion';
import { User, Save, ArrowLeft, ShieldCheck } from 'lucide-react'; // Camera রিমুভ করা হয়েছে
import Link from 'next/link';

export default function ProfileUpdate() {
  const [user, setUser] = useState({ name: '' });
  const [loading, setLoading] = useState(false);
  const API_BASE_URL = 'http://localhost:3000';

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("Please login first!");
      setLoading(false);
      return;
    }

    try {
      const decoded: any = jwtDecode(token);
      const userId = decoded.id || decoded.sub;

      const res = await axios.patch(`${API_BASE_URL}/users/${userId}`, 
        { name: user.name }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Profile updated successfully!");
      console.log("Updated Data:", res.data);
    } catch (err: any) {
      console.error("Update error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Update failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-20 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Aesthetic Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Back to Tickets Link */}
      <Link href="/my-bookings" className="absolute top-10 left-10 flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </Link>

      <div className="relative z-10 w-full max-w-md">
        <header className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-2">
              Edit <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-700">Profile.</span>
            </h1>
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.3em]">Personalize your account details</p>
          </motion.div>
        </header>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-[3rem] backdrop-blur-2xl shadow-2xl relative"
        >
          {/* Avatar Preview Section - ক্যামেরা আইকন ডিলিট করা হয়েছে */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center border-4 border-white/5 shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-105">
                <User size={55} className="text-white/80" />
              </div>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-8">
            {/* Input Field */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 ml-4 flex items-center gap-2">
                <ShieldCheck size={12} className="text-blue-500" /> Identity / Full Name
              </label>
              <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Enter New Name" 
                  className="w-full bg-white/5 border border-white/10 py-5 pl-16 pr-8 rounded-[2rem] outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all italic font-bold text-sm tracking-wide"
                  value={user.name}
                  onChange={(e) => setUser({ name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Save Button */}
            <motion.button 
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              className="relative w-full overflow-hidden bg-blue-600 hover:bg-blue-500 py-5 rounded-[2rem] font-black uppercase tracking-[0.3em] text-[11px] transition-all shadow-[0_20px_40px_rgba(37,99,235,0.25)] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Updating...
                </span>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Footer info */}
        <p className="mt-8 text-center text-[9px] text-gray-600 font-bold uppercase tracking-widest">
          Account Security Managed by EventMaster Auth
        </p>
      </div>
    </div>
  );
}