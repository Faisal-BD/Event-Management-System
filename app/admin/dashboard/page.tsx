'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function EventAdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [reportData, setReportData] = useState<any[]>([]);
  const [showReport, setShowReport] = useState(false);
  const API_BASE_URL = 'http://localhost:3000';

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/events/admin/dashboard-summary`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error("Dashboard data fetch failed");
    }
  };

  // সেলস রিপোর্ট জেনারেট করা (নতুন ফিচার)
  const handleGenerateReport = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/events/admin/sales-report`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReportData(res.data);
      setShowReport(true);
    } catch (err) {
      alert("Failed to generate report");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (!stats) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white font-black uppercase italic">Loading Analytics...</div>;

  const dataCards = [
    { label: 'Total Revenue', value: `${stats.totalRevenue} BDT`, color: 'text-blue-500' },
    { label: 'Tickets Sold', value: stats.totalTicketsSold, color: 'text-green-500' },
    { label: 'Total Events', value: stats.totalEvents, color: 'text-purple-500' },
    { label: 'Platform Status', value: 'Live', color: 'text-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 md:p-20">
      <header className="mb-16">
        <h1 className="text-5xl font-black uppercase italic tracking-tighter">
          Event <span className="text-blue-500">Analytics</span>
        </h1>
        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-[0.3em] mt-2">Real-time performance tracking</p>
      </header>

      {/* স্ট্যাটস কার্ডস */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dataCards.map((card, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/20 transition-all group"
          >
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-4 group-hover:text-white transition-colors">
              {card.label}
            </p>
            <h2 className={`text-4xl font-black italic tracking-tighter ${card.color}`}>
              {card.value}
            </h2>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111] p-10 rounded-[3rem] border border-white/5">
          <h3 className="text-xl font-bold uppercase italic mb-6">Quick Actions</h3>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleGenerateReport}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
            >
              Generate Sales Report
            </button>
            <Link href="/admin/users">
              <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                Manage All Users
              </button>
            </Link>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600/20 to-transparent p-10 rounded-[3rem] border border-blue-500/10 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black uppercase italic">Ready for next?</h3>
            <p className="text-gray-400 text-xs font-bold uppercase mt-1">Add a new blockbuster event today.</p>
          </div>
          <Link href="/events/create">
            <button className="w-16 h-16 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-2xl font-bold transition-all transform hover:scale-110">+</button>
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {showReport && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="bg-[#111] w-full max-w-4xl max-h-[80vh] overflow-hidden rounded-[3rem] border border-white/10 flex flex-col"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-2xl font-black uppercase italic">Sales <span className="text-blue-500">Report</span></h2>
                <button onClick={() => setShowReport(false)} className="text-gray-500 hover:text-white font-black">CLOSE [X]</button>
              </div>
              <div className="overflow-y-auto p-8">
                <table className="w-full text-left">
                  <thead className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                    <tr>
                      <th className="pb-4">Event Title</th>
                      <th className="pb-4 text-center">Seat</th>
                      <th className="pb-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {reportData.map((item, i) => (
                      <tr key={i} className="border-b border-white/5">
                        <td className="py-4 font-bold uppercase italic text-xs">{item.eventTitle}</td>
                        <td className="py-4 text-center font-mono text-blue-500">{item.seatNumber}</td>
                        <td className="py-4 text-right font-black">{item.price} BDT</td>
                      </tr>
                    ))}
                    {reportData.length === 0 && (
                      <tr><td colSpan={3} className="py-10 text-center text-gray-600 uppercase text-xs font-bold">No sales data available</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}