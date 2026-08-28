'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Filter, MapPin, Ticket, BarChart3, Trash2, ChevronDown, ChevronUp, Plus, Calendar, Users, Zap } from 'lucide-react';

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSeat, setSelectedSeat] = useState<{ eventId: number; seatNumber: string } | null>(null);
  const [expandedEvents, setExpandedEvents] = useState<number[]>([]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const router = useRouter();
  const API_BASE_URL = 'http://localhost:3000';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const fetchEvents = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get(`${API_BASE_URL}/events`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(res.data.data || []);
      setFilteredEvents(res.data.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Fetch Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    const role = localStorage.getItem('role');
    setUserRole(role);
    fetchEvents();
  }, []);

  useEffect(() => {
    let result = events;
    if (searchQuery) {
      result = result.filter((event) =>
        JSON.stringify(event).toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory !== 'All') {
      result = result.filter((event) =>
        (event.category || '').toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    setFilteredEvents(result);
  }, [searchQuery, selectedCategory, events]);

  const handlePayment = async () => {
    if (!selectedSeat) return;
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login first!");
      return router.push('/login');
    }
    try {
      const res = await axios.post(
        `${API_BASE_URL}/events/${selectedSeat.eventId}/lock-seat`,
        { seatNumber: selectedSeat.seatNumber },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.paymentUrl) {
        alert(`Seat ${selectedSeat.seatNumber} locked for 10 mins. Redirecting...`);
        window.location.href = res.data.paymentUrl;
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "This seat is currently unavailable.");
    }
  };

  const toggleExpand = (eventId: number) => {
    setExpandedEvents(prev =>
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
  };

  const handleDelete = async (eventId: number) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this event?");
    if (!isConfirmed) return;
    const token = localStorage.getItem('token');
    if (!token) { alert("Session expired."); return router.push('/login'); }
    try {
      await axios.delete(`${API_BASE_URL}/events/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const updated = events.filter((e) => e.id !== eventId);
      setEvents(updated);
      setFilteredEvents(updated);
      alert("Event deleted successfully!");
    } catch (err: any) {
      alert(err.response?.data?.message || "Delete failed.");
    }
  };

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return { day: '??', month: '???', full: 'Date TBA' };
    const d = new Date(dateStr);
    return {
      day: d.getDate().toString().padStart(2, '0'),
      month: d.toLocaleString('en', { month: 'short' }).toUpperCase(),
      full: d.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    };
  };

  // Count available seats
  const availableCount = (seats: any[]) => seats?.filter(s => s.status !== 'booked').length || 0;

  if (loading) return (
    <div className="min-h-screen bg-[#060608] flex flex-col items-center justify-center text-white gap-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
        <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-indigo-500/10 border-b-indigo-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
      <p className="text-[9px] font-black uppercase tracking-[0.6em] text-blue-400/60">Loading Events...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060608] text-white overflow-x-hidden relative">

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-15%] w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)' }} />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.015]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>


      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-300"
          style={{
            background: scrolled ? 'rgba(6,6,8,0.92)' : 'rgba(6,6,8,0.6)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: scrolled ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(255,255,255,0.06)',
            boxShadow: scrolled ? '0 12px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)' : '0 4px 24px rgba(0,0,0,0.2)',
          }}
        >
          
          <div className="flex items-center gap-2.5 cursor-pointer select-none" onClick={() => router.push('/')}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', boxShadow: '0 0 16px rgba(37,99,235,0.45)' }}>
              <span className="text-white font-black text-[12px] italic">E</span>
            </div>
            <span className="text-[15px] font-black uppercase tracking-tighter italic">
              Event<span className="text-blue-500">Master</span>
            </span>
          </div>

          
          <div className="hidden md:flex items-center gap-1">
            {[
              { name: 'Home', path: '/' },
              { name: 'Events', path: '/events' },
              { name: 'My Bookings', path: '/my-bookings' },
            ].map((item) => (
              <Link key={item.name} href={item.path}
                className="px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/[0.07] transition-all duration-200">
                {item.name}
              </Link>
            ))}
          </div>

          
          <div className="flex items-center gap-2">
            {userRole === 'admin' ? (
              <>
                <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl bg-blue-500/15 border border-blue-500/25 text-blue-400">Admin</span>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => { localStorage.clear(); router.push('/login'); }}
                  className="text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl text-white"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)', boxShadow: '0 4px 16px rgba(37,99,235,0.4)' }}>
                  Logout
                </motion.button>
              </>
            ) : userRole === 'user' ? (
              <>
                <Link href="/my-bookings"
                  className="text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.07] transition-all border border-transparent hover:border-white/[0.08]">
                  My Bookings
                </Link>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => { localStorage.clear(); router.push('/login'); }}
                  className="text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl text-white"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)', boxShadow: '0 4px 16px rgba(37,99,235,0.4)' }}>
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <button onClick={() => router.push('/login')}
                  className="text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.07] transition-all border border-transparent hover:border-white/[0.08]">
                  Login
                </button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => router.push('/register')}
                  className="text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl text-white"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)', boxShadow: '0 4px 16px rgba(37,99,235,0.4)' }}>
                  Register
                </motion.button>
              </>
            )}
          </div>
        </motion.div>
      </nav>

      
      <div className="relative z-10 px-6 md:px-16 pt-28 pb-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-[8px] font-black text-blue-400 uppercase tracking-[0.4em]">Live Marketplace</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/8">
              <Zap size={9} className="text-yellow-400" />
              <span className="text-[8px] font-black text-gray-400 uppercase tracking-[0.3em]">{filteredEvents.length} Events Available</span>
            </div>
          </div>

          <h1 className="font-black uppercase italic leading-[0.82] mb-2"
            style={{ fontSize: 'clamp(52px, 9vw, 96px)', letterSpacing: '-2px' }}>
            Discover<br />
            <span style={{ WebkitTextStroke: '2px rgba(59,130,246,0.6)', color: 'transparent' }}>Amazing</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600">Events.</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium mt-4 max-w-md">
            Book your seat instantly. Real-time availability. Secure payments.
          </p>
        </motion.div>
      </div>

      
      <div className="relative z-10 px-6 md:px-16 mb-12">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
            <input
              type="text"
              placeholder="Search events, locations..."
              className="w-full bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.12] focus:border-blue-500/40 focus:bg-white/[0.05] pl-12 pr-6 py-4 rounded-2xl text-[11px] font-bold uppercase tracking-widest outline-none transition-all duration-300 text-white placeholder:text-gray-700 backdrop-blur-sm"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          
          <div className="relative">
            <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" size={14} />
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" size={13} />
            <select
              className="bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.12] pl-12 pr-12 py-4 rounded-2xl text-[11px] font-bold uppercase tracking-widest outline-none cursor-pointer appearance-none transition-all duration-300 text-gray-300 backdrop-blur-sm"
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ minWidth: '180px' }}
            >
              <option value="All" className="bg-[#0a0a12]">All Categories</option>
              <option value="Concert" className="bg-[#0a0a12]">Concert</option>
              <option value="Workshop" className="bg-[#0a0a12]">Workshop</option>
              <option value="Sports" className="bg-[#0a0a12]">Sports</option>
              <option value="Music" className="bg-[#0a0a12]">Music</option>
              <option value="Tech" className="bg-[#0a0a12]">Tech</option>
              <option value="Education" className="bg-[#0a0a12]">Education</option>
            </select>
          </div>

          
          {userRole === 'admin' && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => router.push('/events/create')}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-[11px] font-black rounded-2xl uppercase tracking-[0.2em] shadow-[0_8px_32px_rgba(37,99,235,0.25)] transition-all whitespace-nowrap"
            >
              <Plus size={15} /> Create Event
            </motion.button>
          )}
        </div>
      </div>

      
      <div className="relative z-10 px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredEvents.length > 0 ? filteredEvents.map((event, index) => {
              const isExpanded = expandedEvents.includes(event.id);
              const visibleSeats = isExpanded ? event.seats : event.seats?.slice(0, 15);
              const dateInfo = formatDate(event.date || event.eventDate || event.startDate);
              const avail = availableCount(event.seats || []);
              const isHovered = hoveredCard === event.id;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  onHoverStart={() => setHoveredCard(event.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="relative flex flex-col rounded-[2rem] overflow-hidden transition-all duration-500"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.01) 100%)',
                    border: isHovered ? '1px solid rgba(59,130,246,0.35)' : '1px solid rgba(255,255,255,0.05)',
                    boxShadow: isHovered ? '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.1)' : '0 8px 32px rgba(0,0,0,0.3)',
                  }}
                >
                  
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={event.banner ? `${API_BASE_URL}/uploads/banners/${event.banner}` : 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80'}
                      className="w-full h-full object-cover transition-transform duration-700"
                      style={{ transform: isHovered ? 'scale(1.06)' : 'scale(1)' }}
                      alt={event.title}
                    />
                    
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, #060608 0%, rgba(6,6,8,0.4) 50%, transparent 100%)' }} />

                    
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.3em]"
                      style={{ background: 'rgba(37,99,235,0.8)', backdropFilter: 'blur(12px)', border: '1px solid rgba(59,130,246,0.4)' }}>
                      {event.category}
                    </div>

                    
                    <div className="absolute top-4 right-4 flex flex-col items-center justify-center rounded-2xl px-3 py-2 min-w-[52px]"
                      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span className="text-white font-black text-xl leading-none">{dateInfo.day}</span>
                      <span className="text-gray-400 font-black text-[8px] uppercase tracking-widest mt-0.5">{dateInfo.month}</span>
                    </div>

                    
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-widest"
                        style={{ background: avail > 0 ? 'rgba(16,185,129,0.15)' : 'rgba(185,28,28,0.15)', border: `1px solid ${avail > 0 ? 'rgba(16,185,129,0.3)' : 'rgba(185,28,28,0.3)'}`, color: avail > 0 ? '#34d399' : '#f87171' }}>
                        <Users size={9} />
                        {avail > 0 ? `${avail} seats left` : 'Sold out'}
                      </div>
                    </div>
                  </div>

                 
                  <div className="flex flex-col flex-1 p-6 gap-4">

                    
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-2xl font-black uppercase italic leading-[0.9] tracking-tight transition-colors duration-300"
                        style={{ color: isHovered ? '#93c5fd' : '#ffffff' }}>
                        {event.title}
                      </h2>
                      <div className="text-right shrink-0">
                        <p className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">from</p>
                        <p className="text-blue-400 font-black text-lg leading-none">৳{Number(event.price).toLocaleString()}</p>
                      </div>
                    </div>

                    
                    <div className="flex flex-wrap gap-2">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-500 bg-white/[0.03] border border-white/[0.06] px-3 py-1.5 rounded-xl">
                        <MapPin size={10} className="text-blue-500" /> {event.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-500 bg-white/[0.03] border border-white/[0.06] px-3 py-1.5 rounded-xl">
                        <Calendar size={10} className="text-blue-500" /> {dateInfo.full}
                      </div>
                    </div>

                    
                    {userRole === 'admin' ? (
                      <div className="flex gap-3 mt-auto pt-2">
                        <button
                          onClick={() => router.push(`/admin/bookings?eventId=${event.id}`)}
                          className="flex-1 py-4 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-blue-500/30 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all text-gray-400 hover:text-white"
                        >
                          <BarChart3 size={13} /> Insights
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="flex-1 py-4 bg-red-500/[0.06] border border-red-500/20 hover:bg-red-600 hover:border-red-500 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all text-red-500 hover:text-white"
                        >
                          <Trash2 size={13} /> Remove
                        </button>
                      </div>
                    ) : (
                     
                      <div className="mt-auto space-y-4 pt-2">

                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Ticket size={11} className="text-blue-500" />
                            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-500">Select Your Seat</span>
                          </div>
                          <div className="flex gap-3">
                            {[
                              { color: 'bg-white/10 border border-white/15', label: 'Free' },
                              { color: 'bg-red-900/20 border border-red-900/20', label: 'Taken' },
                              { color: 'bg-blue-600 border border-blue-500', label: 'Yours' },
                            ].map(l => (
                              <div key={l.label} className="flex items-center gap-1.5">
                                <div className={`w-2.5 h-2.5 rounded-[3px] ${l.color}`} />
                                <span className="text-[7px] font-bold uppercase tracking-widest text-gray-600">{l.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        
                        <div className="grid grid-cols-5 gap-2">
                          {visibleSeats?.map((seat: any) => {
                            const isSel = selectedSeat?.eventId === event.id && selectedSeat?.seatNumber === seat.seatNumber;
                            const isBooked = seat.status === 'booked';
                            return (
                              <motion.button
                                whileHover={!isBooked ? { scale: 1.08, y: -2 } : {}}
                                whileTap={!isBooked ? { scale: 0.92 } : {}}
                                key={seat.id}
                                disabled={isBooked}
                                onClick={() => setSelectedSeat({ eventId: event.id, seatNumber: seat.seatNumber })}
                                className={`py-3 text-[9px] font-black rounded-xl border transition-all duration-200
                                  ${isBooked
                                    ? 'bg-red-900/10 border-red-900/20 text-red-900/30 cursor-not-allowed'
                                    : isSel
                                      ? 'bg-blue-600 border-blue-400 text-white shadow-[0_6px_20px_rgba(37,99,235,0.5)]'
                                      : 'border-white/10 text-gray-500 bg-white/[0.03] hover:border-blue-500/50 hover:text-blue-300 hover:bg-blue-500/5'
                                  }`}
                              >
                                {seat.seatNumber}
                              </motion.button>
                            );
                          })}
                        </div>

                        
                        {event.seats?.length > 15 && (
                          <button
                            onClick={() => toggleExpand(event.id)}
                            className="w-full py-2.5 text-[8px] font-black uppercase tracking-[0.4em] text-blue-500/50 border border-blue-500/10 rounded-xl hover:bg-blue-500/5 hover:text-blue-400 hover:border-blue-500/25 transition-all flex items-center justify-center gap-2"
                          >
                            {isExpanded
                              ? <><ChevronUp size={12} /> Show Less</>
                              : <><ChevronDown size={12} /> {event.seats.length - 15} More Seats</>
                            }
                          </button>
                        )}

                        
                        <AnimatePresence>
                          {selectedSeat?.eventId === event.id && (
                            <motion.button
                              initial={{ opacity: 0, y: 12, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.96 }}
                              transition={{ duration: 0.25 }}
                              onClick={handlePayment}
                              className="relative w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.25em] text-white overflow-hidden group/pay"
                              style={{
                                background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)',
                                boxShadow: '0 12px 40px rgba(37,99,235,0.4)',
                              }}
                            >
                              {/* Shimmer effect */}
                              <div className="absolute inset-0 -translate-x-full group-hover/pay:translate-x-full transition-transform duration-700"
                                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }} />
                              <span className="relative flex items-center justify-center gap-2">
                                <Ticket size={14} />
                                Confirm & Pay · Seat {selectedSeat?.seatNumber}
                              </span>
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            }) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-40 rounded-[3rem] border border-dashed border-white/[0.06] flex flex-col items-center gap-5"
                style={{ background: 'rgba(255,255,255,0.01)' }}
              >
                <div className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
                  <Search size={22} className="text-gray-700" />
                </div>
                <div className="space-y-1">
                  <p className="text-gray-600 text-[10px] uppercase font-black tracking-[0.5em]">No events found</p>
                  <p className="text-gray-700 text-[9px] font-medium">Try a different search or category</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      
     
    </div>
  );
}
