'use client';
import { useEffect, useState, Suspense } from 'react';
import axios from 'axios';
import { toPng } from 'html-to-image';
import { motion } from 'framer-motion';
import { Download, User, Ticket, Clock, Search, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'next/navigation'; 

function AdminBookingsContent() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = 'http://localhost:3000';
  
  const searchParams = useSearchParams();
  const eventIdFilter = searchParams.get('eventId');

  const fetchAllBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      const res = await axios.get(`${API_BASE_URL}/events/admin/all-bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      let data = res.data;
      
      if (eventIdFilter) {
        data = data.filter((b: any) => 
          String(b.eventId) === String(eventIdFilter) || 
          String(b.event?.id) === String(eventIdFilter)
        );
      }

      setBookings(data);
    } catch (error: any) {
      console.error("Error fetching bookings:", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login as admin again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBookings();
  }, [eventIdFilter]);

  const downloadReport = async () => {
    const node = document.getElementById('admin-report-table');
    if (!node) return;

    try {
      const dataUrl = await toPng(node, { 
        backgroundColor: '#0a0a0a', 
        cacheBust: true,
        style: { color: '#ffffff', padding: '40px' }
      });
      const link = document.createElement('a');
      link.download = eventIdFilter ? `event-${eventIdFilter}-report.png` : 'global-bookings-report.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download Error:', err);
      alert("Download failed.");
    }
  };

  const handleCheckIn = async (regId: number) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(`${API_BASE_URL}/events/admin/validate-ticket/${regId}`, 
        {}, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Attendee Checked-In Successfully! 🎉");
      fetchAllBookings();
    } catch (error) {
      alert("Failed to check-in. Make sure you are an admin.");
    }
  };

  const filteredBookings = bookings.filter(b => {
    const searchLower = searchTerm.toLowerCase();
    const eventTitle = (b.event?.title || b.eventTitle || '').toLowerCase();
    const userName = (b.user?.name || 'unknown').toLowerCase();
    const userId = String(b.userId || b.user?.id || b.id);

    return eventTitle.includes(searchLower) || 
           userName.includes(searchLower) || 
           userId.includes(searchLower);
  });

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white font-black text-2xl uppercase italic tracking-tighter">
      Loading <span className="text-blue-500 ml-2">Bookings...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none">
              {eventIdFilter ? 'Event' : 'Global'} <span className="text-blue-500 text-glow">Bookings</span>
            </h1>
            <p className="text-gray-500 text-[10px] mt-3 uppercase tracking-[0.4em] font-bold">
              {eventIdFilter ? `Filtered by Event ID: ${eventIdFilter}` : 'Attendance Management System'}
            </p>
          </motion.div>
          
          <div className="flex gap-4">
             {eventIdFilter && (
               <button 
                 onClick={() => window.location.href = '/admin/bookings'}
                 className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white text-[11px] font-black rounded-2xl transition-all uppercase tracking-widest border border-white/10"
               >
                 Show All
               </button>
             )}
             <motion.button 
               initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
               onClick={downloadReport}
               className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-black rounded-2xl transition-all shadow-[0_10px_30px_-10px_rgba(37,99,235,0.4)] uppercase tracking-widest"
             >
               <Download size={16} />
               Download Report
             </motion.button>
          </div>
        </div>

        <div className="relative mb-10 group max-w-md">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by Event, Name, or User ID..." 
            className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-blue-500/50 text-white text-sm transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          id="admin-report-table" 
          className="bg-[#0f0f0f]/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl relative"
        >
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-600/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/5 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">
                  <th className="px-10 py-7">User Information</th>
                  <th className="px-10 py-7">Event Experience</th>
                  <th className="px-10 py-7 text-center">Seat Details</th>
                  <th className="px-10 py-7">Status</th>
                  <th className="px-10 py-7 text-right">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBookings.length > 0 ? (
                  filteredBookings.map((b, idx) => (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={b.id} 
                      className="group hover:bg-white/[0.03] transition-all"
                    >
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded-xl flex items-center justify-center border border-white/10 shadow-lg">
                            <User size={18} className="text-white/80" />
                          </div>
                          <div>
                            <p className="text-white font-bold text-sm tracking-tight">
                              {b.user?.name || "Unknown User"} 
                              
                              <span className="ml-2 px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs font-black rounded-md border border-blue-500/20">
                                #{b.userId || b.user?.id || b.id}
                              </span>
                            </p>
                            <p className="text-gray-500 text-[9px] uppercase font-bold tracking-tighter">
                              {b.user?.email || "Authorized Participant"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex flex-col">
                          <span className="text-blue-500 font-black text-sm italic uppercase tracking-tighter group-hover:text-blue-400 transition-colors">
                            {b.event?.title || b.eventTitle || 'No Title'}
                          </span>
                          <div className="flex items-center gap-2 mt-1 text-gray-500">
                             <Clock size={10} />
                             <span className="text-[9px] font-bold uppercase tracking-widest">Global Schedule</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6 text-center">
                     <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white font-mono text-xs font-bold">
    
                    {b.seat?.seatNumber ? b.seat.seatNumber : (b.seatId ? `SN-${b.seatId}` : 'N/A')}
                   </span>
                    </td>
                      <td className="px-10 py-6">
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                          b.status === 'attended' 
                            ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' 
                            : b.status === 'confirmed' 
                            ? 'bg-green-500/10 border-green-500/20 text-green-500' 
                            : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            b.status === 'attended' ? 'bg-blue-500' : b.status === 'confirmed' ? 'bg-green-500' : 'bg-yellow-500'
                          }`} />
                          {b.status}
                        </span>
                      </td>
                      <td className="px-10 py-6 text-right">
                        {b.status !== 'attended' ? (
                          <button 
                            onClick={() => handleCheckIn(b.id)}
                            className="bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black px-5 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-blue-600/20 uppercase tracking-widest"
                          >
                            Verify Attendance
                          </button>
                        ) : (
                          <div className="flex items-center justify-end gap-2 text-blue-500">
                             <span className="text-[9px] font-black uppercase tracking-widest">Verified</span>
                             <ShieldCheck size={18} />
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-24 text-center">
                      <Ticket size={40} className="mx-auto text-gray-800 mb-4" />
                      <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-xs">No records found for this view</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .text-glow {
          text-shadow: 0 0 20px rgba(37, 99, 235, 0.3);
        }
      `}</style>
    </div>
  );
}

export default function AdminBookings() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
      <AdminBookingsContent />
    </Suspense>
  );
}