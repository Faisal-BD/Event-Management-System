'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ImagePlus, MapPin, Calendar, Tag, CreditCard, AlignLeft, ArrowLeft, Camera, User, ChevronDown } from 'lucide-react';

export default function CreateEvent() {
  const [formData, setFormData] = useState({ title: '', description: '', location: '', price: '', date: '', category: 'Workshop' });
  const [banner, setBanner] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      alert("Access Denied! Admins only.");
      router.push('/events');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (banner) data.append('banner', banner);

    try {
      await axios.post('http://127.0.0.1:3000/events/create', data, {
        headers: { 
          Authorization: `Bearer ${token}`, 
          'Content-Type': 'multipart/form-data' 
        }
      });
      alert('Event Created Successfully! 🎉');
      router.push('/events');
    } catch (err: any) { 
      console.error(err.response?.data);
      alert(err.response?.data?.message || 'Failed to publish event.'); 
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 text-white text-sm transition-all placeholder:text-gray-600 appearance-none";

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="max-w-2xl w-full bg-[#0f0f0f]/80 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full"></div>
        
        <header className="relative z-10 mb-10">
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => router.back()}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="px-4 py-1 bg-blue-600/10 border border-blue-500/20 rounded-full">
               <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Administrator</span>
            </div>
          </div>
          
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">
            Edit <span className="text-blue-500">Experience</span>
          </h2>
          <p className="text-gray-500 text-[10px] mt-2 uppercase tracking-[0.3em] font-bold">Personalize event details</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          
          <div className="relative group">
            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input type="text" placeholder="Enter New Title" required className={inputClass} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>

          <div className="relative group">
            <AlignLeft className="absolute left-4 top-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
            <textarea placeholder="Event Description..." required className={`${inputClass} h-28 resize-none pt-4`} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="relative group">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input type="text" placeholder="Location" required className={inputClass} onChange={e => setFormData({...formData, location: e.target.value})} />
            </div>
            
            
            <div className="relative group">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors z-10" size={18} />
              <select 
                className={`${inputClass} cursor-pointer relative z-0`} 
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option value="Workshop" className="bg-[#0f0f0f]">Workshop</option>
                <option value="Music" className="bg-[#0f0f0f]">Music</option>
                <option value="Tech" className="bg-[#0f0f0f]">Tech</option>
                <option value="Corporate" className="bg-[#0f0f0f]">Corporate</option>
                <option value="Sports" className="bg-[#0f0f0f]">Sports</option>
                <option value="Education" className="bg-[#0f0f0f]">Education</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" size={16} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative group">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input type="number" placeholder="Price (BDT)" required className={inputClass} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input type="date" required className={`${inputClass} block`} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
          </div>

          
          <label className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] flex items-center gap-6 group hover:bg-white/[0.05] transition-all cursor-pointer block">
             <div className="relative pointer-events-none">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-900 rounded-2xl flex items-center justify-center border-4 border-white/5 overflow-hidden shadow-xl">
                  {banner ? (
                    <img src={URL.createObjectURL(banner)} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <User size={28} className="text-white/70" />
                  )}
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 p-2 bg-blue-600 rounded-full border-4 border-[#0f0f0f] shadow-lg">
                  <Camera size={10} className="text-white" />
                </div>
             </div>
             
             <div className="flex-1 pointer-events-none">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Banner Image</span>
                  <p className="text-xs text-gray-500 font-medium truncate max-w-[200px]">
                    {banner ? banner.name : "Click anywhere here to upload banner"}
                  </p>
                </div>
             </div>
             
             <div className="p-3 bg-white/5 rounded-xl text-gray-500 group-hover:text-blue-500 transition-colors pointer-events-none">
                <ImagePlus size={20} />
             </div>
             
             <input type="file" accept="image/*" className="hidden" onChange={e => setBanner(e.target.files?.[0] || null)} />
          </label>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-[0_10px_20px_-10px_rgba(37,99,235,0.5)] transform active:scale-[0.98] transition-all uppercase text-xs tracking-[0.2em]"
          >
            {loading ? "Publishing..." : "Save Changes"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}