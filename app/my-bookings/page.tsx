'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toPng } from 'html-to-image';
import { Download, UserCircle, MapPin, Ticket, Star } from 'lucide-react';
import Link from 'next/link';

export default function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewData, setReviewData] = useState<{ [key: number]: { rating: number; comment: string } }>({});
  const [submittedReviews, setSubmittedReviews] = useState<{ [key: number]: boolean }>({});
  const [submitting, setSubmitting] = useState<{ [key: number]: boolean }>({});

  const API_BASE_URL = 'http://localhost:3000';

  const downloadTicket = (id: string) => {
    const element = document.getElementById(`ticket-card-${id}`);
    if (element) {
      toPng(element, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: '#111111',
      })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `Ticket-ID-${id}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Download failed:', err);
        alert('Download failed!');
      });
    }
  };

  const handleRating = (eventId: number, rating: number) => {
    setReviewData(prev => ({
      ...prev,
      [eventId]: { ...prev[eventId], rating }
    }));
  };

  const handleComment = (eventId: number, comment: string) => {
    setReviewData(prev => ({
      ...prev,
      [eventId]: { ...prev[eventId], comment }
    }));
  };

  const submitReview = async (eventId: number) => {
    const token = localStorage.getItem('token');
    const data = reviewData[eventId];

    if (!data?.rating) {
      alert('Please select a star rating!');
      return;
    }

    setSubmitting(prev => ({ ...prev, [eventId]: true }));

    try {
      await axios.post(
        `${API_BASE_URL}/events/${eventId}/reviews`,
        { rating: data.rating, comment: data.comment || '' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubmittedReviews(prev => ({ ...prev, [eventId]: true }));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Review submit failed!');
    } finally {
      setSubmitting(prev => ({ ...prev, [eventId]: false }));
    }
  };

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError("Please login to see your bookings.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`${API_BASE_URL}/events/my-bookings`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
        setBookings(data);
      } catch (err: any) {
        setError("Failed to fetch bookings.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white font-black uppercase italic tracking-tighter">
      Loading Tickets...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 md:p-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex justify-between items-end mb-16">
        <div>
          <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] mb-2">Member Access</p>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-700">Tickets.</span>
          </motion.h1>
        </div>

        <Link href="/profile">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl cursor-pointer hover:bg-white/10 transition-all shadow-xl"
          >
            <UserCircle size={18} className="text-blue-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Edit Profile</span>
          </motion.div>
        </Link>
      </div>
      
      {error && <p className="text-red-500 font-bold mb-4 uppercase text-xs">⚠️ {error}</p>}

      {bookings.length === 0 ? (
        <div className="text-gray-600 font-bold uppercase tracking-widest text-sm text-center py-20 border border-dashed border-white/10 rounded-[2rem]">
          No bookings found in your account.
        </div>
      ) : (
        <div className="flex flex-col gap-10 relative z-10">
          {bookings.map((booking, index) => (
            <motion.div
              key={`booking-${booking.id}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col gap-0"
            >
              {/* ── Ticket Card ── */}
              <motion.div
                id={`ticket-card-${booking.id}`}
                whileHover={{ y: -3 }}
                style={{ backgroundColor: '#111111' }}
                className="relative flex flex-col md:flex-row border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-blue-500/50 transition-all group shadow-2xl"
              >
                <div className="flex-grow p-8 border-r border-dashed border-white/20 relative">
                  <div className="hidden md:block absolute top-[-15px] right-[-15px] w-8 h-8 bg-[#0a0a0a] rounded-full border border-white/10" />
                  <div className="hidden md:block absolute bottom-[-15px] right-[-15px] w-8 h-8 bg-[#0a0a0a] rounded-full border border-white/10" />

                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-[9px] px-4 py-1 rounded-full font-black uppercase tracking-widest ${
                      booking.status === 'confirmed' || booking.status === 'booked' || booking.status === 'registered'
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {booking.status || 'pending'}
                    </span>
                    <Ticket className="text-white/10 group-hover:text-blue-500 transition-colors" size={20} />
                  </div>

                  <h2 className="text-3xl font-black italic uppercase leading-[0.95] mb-6 tracking-tighter">
                    {booking.event?.title || 'Event Ticket'}
                  </h2>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={14} className="text-blue-600" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">AIUB Auditorium / Online</span>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black uppercase text-blue-500 tracking-[0.2em]">Seat Details</span>
                      <span className="text-xl font-black text-white leading-none uppercase tracking-tighter">
                        {booking.seat?.seatNumber || booking.seatNo || (booking.seatId ? `SN-${booking.seatId}` : 'N/A')}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={() => downloadTicket(booking.id)}
                    className="w-full md:w-auto flex items-center justify-center gap-2 py-3 px-6 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all group/btn"
                  >
                    <Download size={14} className="group-hover/btn:scale-125 transition-transform" />
                    Download PNG
                  </button>
                </div>

                <div className="w-full md:w-44 bg-white/[0.02] p-8 flex flex-col items-center justify-center bg-gradient-to-br from-transparent to-blue-600/5">
                  <div className="bg-white p-3 rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-4 hover:scale-105 transition-transform duration-500">
                    <img 
                      src={`${API_BASE_URL}/uploads/qrcodes/ticket-${booking.id}.png`} 
                      alt="QR" 
                      className="w-24 h-24 md:w-28 md:h-28"
                      crossOrigin="anonymous" 
                      onError={(e: any) => {
                        e.target.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=TicketID-${booking.id}`;
                      }}
                    />
                  </div>
                  <p className="text-[8px] font-black uppercase text-gray-600 tracking-[0.4em] whitespace-nowrap">Scan for Entry</p>
                </div>
              </motion.div>

              
              <AnimatePresence>
                {booking.event?.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ backgroundColor: '#0e0e0e' }}
                    className="border border-t-0 border-white/10 rounded-b-[2rem] px-8 py-6 flex flex-col md:flex-row items-start md:items-center gap-6"
                  >
                    {submittedReviews[booking.event.id] ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3 w-full"
                      >
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={16} className={s <= (reviewData[booking.event.id]?.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'} />
                          ))}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-green-400">
                          ✓ Review Submitted! Thank you.
                        </span>
                      </motion.div>
                    ) : (
                      <>
                        {/* Star Rating */}
                        <div className="flex flex-col gap-2">
                          <span className="text-[9px] font-black uppercase text-blue-500 tracking-[0.2em]">Rate This Event</span>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <motion.button
                                key={star}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleRating(booking.event.id, star)}
                                className="focus:outline-none"
                              >
                                <Star
                                  size={22}
                                  className={`transition-colors ${
                                    star <= (reviewData[booking.event.id]?.rating || 0)
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-gray-700 hover:text-yellow-400'
                                  }`}
                                />
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        {/* Comment Input */}
                        <div className="flex-grow w-full md:w-auto">
                          <input
                            type="text"
                            placeholder="Write a short review... (optional)"
                            value={reviewData[booking.event.id]?.comment || ''}
                            onChange={(e) => handleComment(booking.event.id, e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[11px] font-bold tracking-wider text-white placeholder-gray-600 focus:border-blue-500/50 outline-none transition-all"
                          />
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => submitReview(booking.event.id)}
                          disabled={submitting[booking.event.id]}
                          className="whitespace-nowrap px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                        >
                          {submitting[booking.event.id] ? 'Submitting...' : 'Submit Review'}
                        </motion.button>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
