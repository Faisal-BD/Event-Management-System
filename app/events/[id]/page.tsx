'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react'; 

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(5); 
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = 'http://localhost:3000';

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const eventRes = await axios.get(`${API_BASE_URL}/events/${id}`);
        setEvent(eventRes.data);

        const reviewRes = await axios.get(`${API_BASE_URL}/events/${id}/reviews`);
        setReviews(reviewRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEventData();
  }, [id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert("Please login to give a review!");

    try {
      const res = await axios.post(
        `${API_BASE_URL}/events/${id}/reviews`,
        { 
          comment: newReview,
          rating: rating 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews([res.data, ...reviews]); 
      setNewReview('');
      setRating(5); 
      alert("Review submitted successfully!");
    } catch (err) {
      alert("Failed to submit review. Make sure you are logged in.");
    }
  };

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Loading Event...</div>;
  if (!event) return <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Event not found!</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 md:p-20">
      <div className="max-w-4xl mx-auto">
        <motion.img 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          src={`${API_BASE_URL}/uploads/banners/${event.banner}`}
          className="w-full h-64 object-cover rounded-[2rem] border border-white/10 mb-8"
          onError={(e: any) => e.target.src = 'https://via.placeholder.com/800x400?text=Event+Banner'}
        />
        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-4">{event.title}</h1>
        <p className="text-gray-400 mb-8">{event.description}</p>

        <hr className="border-white/10 my-12" />

        <div className="space-y-8">
          <h2 className="text-2xl font-bold uppercase italic text-blue-500">Reviews & Feedback</h2>

          
          <div className="flex items-center gap-4 mb-4 bg-[#111] p-4 rounded-2xl border border-white/5 w-fit">
            <span className="text-xs font-bold uppercase text-gray-400">Your Rating:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-all hover:scale-110"
                >
                  <Star 
                    size={20} 
                    fill={star <= rating ? "#3b82f6" : "none"} 
                    color={star <= rating ? "#3b82f6" : "#333"} 
                  />
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <textarea
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Share your experience about this event..."
              className="w-full bg-[#111] border border-white/10 rounded-2xl p-4 text-sm focus:border-blue-500 outline-none transition-all"
              rows={3}
              required
            />
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold uppercase text-xs transition-all"
            >
              Post Review
            </button>
          </form>

          <div className="space-y-4 mt-8">
            {reviews.length === 0 ? (
              <p className="text-gray-600 text-sm italic">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((rev, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-[#111] p-6 rounded-2xl border border-white/5"
                >
                  
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        fill={i < (rev.rating || 5) ? "#3b82f6" : "none"} 
                        color={i < (rev.rating || 5) ? "#3b82f6" : "#333"} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-2">{rev.comment}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">
                      User ID: {rev.userId || 'Verified Attendee'}
                    </span>
                    <span className="text-[9px] text-gray-600 italic">
                      {new Date(rev.createdAt || Date.now()).toLocaleDateString()}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}