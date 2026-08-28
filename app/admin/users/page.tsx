'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { User, Mail, Shield, RefreshCw, Search, ShieldCheck, ShieldAlert } from 'lucide-react';

export default function UserList() {
  const [users, setUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const API_BASE_URL = 'http://localhost:3000';

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        router.push('/login');
        return;
      }

      const res = await axios.get(`${API_BASE_URL}/events/all-users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (error: any) {
      if (error?.response?.status === 401) {
        localStorage.clear();
        router.push('/login');
        return;
      }
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateRole = async (userId: number, newRole: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return router.push('/login');

      await axios.patch(`${API_BASE_URL}/events/admin/update-role/${userId}`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`User role updated to ${newRole} 🎉`);
      fetchUsers();
    } catch (error: any) {
      if (error?.response?.status === 401) {
        localStorage.clear();
        router.push('/login');
        return;
      }
      alert("Failed to update role");
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white font-black text-2xl uppercase italic tracking-tighter">
      Scanning <span className="text-blue-500 ml-2">Database...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-16 font-sans relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-black uppercase italic tracking-tighter leading-none"
          >
            System <span className="text-blue-500">Users</span>
          </motion.h1>
          <p className="text-gray-500 text-[10px] mt-3 uppercase tracking-[0.4em] font-bold">Access Control & Member Directory</p>
        </header>

        <div className="relative mb-10 group max-w-md">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 text-white text-sm transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.length > 0 ? filteredUsers.map((user, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={user.id}
              className="bg-[#0f0f0f]/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white/5 hover:border-blue-500/30 transition-all group relative overflow-hidden shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-900 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg group-hover:scale-110 transition-transform">
                  <User size={24} className="text-white/80" />
                </div>
                <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border flex items-center gap-1.5 ${
                  user.role === 'admin'
                    ? 'bg-blue-500/10 border-blue-500/20 text-blue-500'
                    : 'bg-white/5 border-white/10 text-gray-400'
                }`}>
                  {user.role === 'admin' ? <ShieldCheck size={10} /> : <ShieldAlert size={10} />}
                  {user.role}
                </div>
              </div>

              <h3 className="text-xl font-black italic uppercase tracking-tighter mb-1 text-white group-hover:text-blue-500 transition-colors">
                {user.name}
              </h3>

              <div className="flex items-center gap-2 text-gray-500 mb-6">
                <Mail size={12} />
                <p className="text-[10px] font-bold truncate">{user.email}</p>
              </div>

              <div className="pt-6 border-t border-white/5">
                <button
                  onClick={() => handleUpdateRole(user.id, user.role === 'admin' ? 'user' : 'admin')}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-blue-600 text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest group-hover:shadow-[0_0_20px_rgba(37,99,235,0.2)]"
                >
                  <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                  Switch to {user.role === 'admin' ? 'User' : 'Admin'}
                </button>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-full p-20 text-center bg-white/5 rounded-[2.5rem] border border-white/5 border-dashed">
              <Shield size={40} className="mx-auto text-gray-800 mb-4" />
              <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-xs">No users identified</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
