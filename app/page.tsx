'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const slides = [
  { id: 1, title: "Feel the Energy", subtitle: "SPORTS ADVENTURES", image: "/s10.jpg", category: "Sports" },
  { id: 2, title: "Pure Harmony", subtitle: "LIVE MUSIC SESSIONS", image: "/m10.jpg", category: "Music" },
  { id: 3, title: "Master Your Craft", subtitle: "TECH WORKSHOPS", image: "/w1.jpg", category: "Workshop" },
  { id: 4, title: "Epic Nights", subtitle: "MEGA CONCERTS", image: "/c2.jpg", category: "Concert" },
  { id: 5, title: "Expand Your Knowledge", subtitle: "ACADEMIC EVENTS", image: "/a10.jpg", category: "Academic" },
  { id: 6, title: "Unforgettable Shows", subtitle: "LIVE CONCERTS", image: "/c10.jpg", category: "Concert" },
  { id: 7, title: "Build Something Great", subtitle: "SKILL WORKSHOPS", image: "/w10.jpg", category: "Workshop" },
];

const CATEGORIES = ['All', 'Sports', 'Cultural', 'Academic', 'Workshop', 'Music', 'Concert'];

const STATS = [
  { num: '120+', label: 'Events hosted' },
  { num: '5K+', label: 'Tickets sold' },
  { num: '98%', label: 'Satisfaction rate' },
];

const FEATURES = [
  { icon: '🎟', title: 'Instant Ticket', desc: 'QR code ticket instantly after payment. Download as PDF anytime.' },
  { icon: '💺', title: 'Seat Selection', desc: 'Interactive seat map. Choose your preferred spot before booking.' },
  { icon: '⭐', title: 'Reviews & Ratings', desc: 'Rate events after attending. Help fellow AIUBians decide.' },
];

const TESTIMONIALS = [
  { name: 'Rafiul Islam', dept: 'CSE', text: 'EventMaster made booking so easy! Got my QR ticket instantly and the seat selection was smooth.', rating: 5 },
  { name: 'Nusrat Jahan', dept: 'BBA', text: 'Love how I can filter events by category. Found the music fest within seconds!', rating: 5 },
  { name: 'Tanvir Ahmed', dept: 'EEE', text: 'The real-time seat map is a game changer. No more confusion about which seat is available.', rating: 4 },
];

interface Seat {
  id: number;
  status: 'available' | 'pending' | 'booked';
}

interface Event {
  id: string;
  title: string;
  category: string;
  date: string;
  venue?: string;
  location?: string;
  price: number;
  capacity: number;
  seats?: Seat[];
  available_seats?: number;
  image_url?: string;
  banner?: string;
  emoji?: string;
}

function getAvailableSeats(event: Event): number {
  if (event.seats && Array.isArray(event.seats)) {
    return event.seats.filter(s => s.status === 'available').length;
  }
  if (typeof event.available_seats === 'number') return event.available_seats;
  return event.capacity ?? 0;
}

export default function HomePage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [events, setEvents] = useState<Event[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [countdownEvent, setCountdownEvent] = useState<Event | null>(null);

  useEffect(() => {
    if (events.length === 0) return;

    const upcoming = events
      .filter(e => new Date(e.date) > new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (upcoming.length === 0) return;

    let currentIndex = 0;
    setCountdownEvent(upcoming[0]);

    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(upcoming[currentIndex].date);
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        currentIndex = (currentIndex + 1) % upcoming.length;
        setCountdownEvent(upcoming[currentIndex]);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [events]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:3000/events', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => { setEvents(data.data || []); setLoadingEvents(false); })
      .catch(() => setLoadingEvents(false));
  }, []);

  const filteredEvents = events.filter((e) => {
    const matchCat = activeCategory === 'All' || (e.category || '').toLowerCase() === activeCategory.toLowerCase();
    const venue = e.venue || e.location || '';
    const matchSearch =
      searchQuery === '' ||
      (e.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.category || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const getCategoryColor = (cat: string) => {
    const map: Record<string, string> = {
      Sports: '#3b82f6', Cultural: '#a78bfa', Academic: '#4ade80',
      Workshop: '#4ade80', Music: '#f472b6', Concert: '#fb923c',
    };
    return map[cat] || '#3b82f6';
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0a0a] text-white">

      {/* Ambient glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none z-10" />

      {/* ── Floating Navbar ── */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-7xl">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full px-8 py-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <div className="text-xl font-black uppercase tracking-tighter italic cursor-pointer" onClick={() => router.push('/')}>
            Event<span className="text-blue-500">Master</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {[{ name: 'Home', path: '/' }, { name: 'Events', path: '/events' }, { name: 'My Bookings', path: '/my-bookings' }].map((item) => (
              <Link key={item.name} href={item.path} className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => router.push('/register')} className="text-[10px] font-black uppercase tracking-widest px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-600 transition-all">
              Register
            </button>
            <button onClick={() => router.push('/login')} className="text-[10px] font-black uppercase tracking-widest px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero Slider ── */}
      <div className="absolute inset-0 z-0" style={{ height: '100vh' }}>
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.category}
              className="w-full h-full object-cover object-center"
              style={{ display: 'block', minHeight: '100vh' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/85 via-[#0a0a0a]/50 to-[#0a0a0a]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/30" />
          </div>
        ))}
      </div>

      <main className="relative z-20 flex flex-col justify-center px-10 md:px-24 min-h-screen">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-400/50 bg-blue-500/20 text-[10px] font-black tracking-[0.3em] text-blue-300 uppercase mb-8 w-fit backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
             OFFICIAL PLATFORM
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.85] uppercase italic drop-shadow-2xl">
            Manage Events <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-blue-600">
              {slides[current].category}.
            </span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-xl mb-8 leading-relaxed font-medium italic drop-shadow-lg">
            {slides[current].title} — Welcome to EventMaster. A modern solution for premium booking and seat reservations.
          </p>
          <div className="flex gap-8 mb-10 pb-8 border-b border-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-2xl font-black">{s.num}</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-widest">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-5">
            <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(37,99,235,0.5)' }} whileTap={{ scale: 0.95 }} onClick={() => router.push('/events')} className="bg-blue-500 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
              Explore Events
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => router.push('/register')} className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest">
              Join the Community
            </motion.button>
          </div>
        </motion.div>
        <div className="absolute bottom-12 left-10 md:left-24 flex gap-3">
          {slides.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)} className={`h-2 transition-all duration-500 rounded-full cursor-pointer ${i === current ? 'w-16 bg-blue-400' : 'w-4 bg-white/30 hover:bg-white/50'}`} />
          ))}
        </div>
      </main>

      {/* ── Countdown Timer ── */}
      <section className="relative z-20 bg-gradient-to-r from-blue-600/10 via-blue-500/5 to-blue-600/10 border-y border-blue-500/10 py-14 px-10 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-1">Next Big Event</p>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              {countdownEvent?.title || 'Coming Soon'}
            </h2>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">
              {countdownEvent?.location || countdownEvent?.venue || 'AIUB Campus'}
            </p>
          </div>
          <div className="flex gap-4 md:gap-8">
            {[
              { val: timeLeft.days, label: 'Days' },
              { val: timeLeft.hours, label: 'Hours' },
              { val: timeLeft.minutes, label: 'Mins' },
              { val: timeLeft.seconds, label: 'Secs' },
            ].map(({ val, label }) => (
              <div key={label} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-2xl md:text-3xl font-black tabular-nums">
                    {String(val).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest mt-2">{label}</span>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/events')}
            className="px-8 py-4 rounded-full bg-blue-500 hover:bg-blue-600 text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap"
          >
            Book Now →
          </motion.button>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="relative z-20 px-10 md:px-24 py-20 bg-[#0a0a0a]">
        <div className="mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-2">Browse Events</p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-1">
            Upcoming Events{' '}
            <span className="text-[11px] font-black tracking-widest px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 align-middle">LIVE</span>
          </h2>
          <p className="text-xs text-gray-500">Filter by category, date, and availability</p>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-xl px-5 py-3.5 mb-5 focus-within:border-blue-500/40 transition-colors">
          <span className="text-gray-500">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events, categories, venues..."
            className="bg-transparent outline-none text-white text-sm flex-1 placeholder-gray-600"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-gray-500 hover:text-white text-xs transition-colors">✕</button>
          )}
        </div>

        {/* Category tags */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-all ${
                activeCategory === cat
                  ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                  : 'bg-white/[0.03] border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Skeleton */}
        {loadingEvents && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-[#111118] border border-white/[0.07] rounded-2xl overflow-hidden animate-pulse">
                <div className="h-36 bg-white/5" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-white/5 rounded w-1/3" />
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No events found */}
        {!loadingEvents && filteredEvents.length === 0 && (
          <div className="text-center py-16 text-gray-600">
            <p className="text-4xl mb-3">🎭</p>
            <p className="text-sm font-bold uppercase tracking-widest">No events found</p>
            <p className="text-xs text-gray-700 mt-2">Try a different search or category</p>
          </div>
        )}

        {/* Event Cards */}
        {!loadingEvents && filteredEvents.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.slice(0, 6).map((event, i) => {
              const availableSeats = getAvailableSeats(event);
              const soldOut = availableSeats === 0;
              const almostFull = availableSeats > 0 && availableSeats <= 10;

              const imageUrl = event.banner
                ? `http://localhost:3000/uploads/banners/${event.banner}`
                : event.image_url || null;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -4 }}
                  onClick={() => !soldOut && router.push(`/events/${event.id}`)}
                  className={`bg-[#111118] border border-white/[0.07] rounded-2xl overflow-hidden group transition-all ${
                    soldOut ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]'
                  }`}
                >
                  <div
                    className="h-36 flex items-center justify-center relative"
                    style={{
                      background: imageUrl ? undefined : `linear-gradient(135deg, ${getCategoryColor(event.category)}22, #0f2440)`,
                      backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    {!imageUrl && (
                      <span className="text-5xl opacity-30">
                        {event.category === 'Music' ? '🎵' : event.category === 'Sports' ? '⚽' : event.category === 'Concert' ? '🎤' : event.category === 'Workshop' ? '💻' : event.category === 'Academic' ? '🎓' : '🎫'}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111118]/80 to-transparent" />
                    <div
                      className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest"
                      style={{
                        backgroundColor: getCategoryColor(event.category) + '33',
                        border: `1px solid ${getCategoryColor(event.category)}55`,
                        color: getCategoryColor(event.category),
                      }}
                    >
                      {event.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold leading-snug mb-3 group-hover:text-blue-300 transition-colors line-clamp-2">{event.title}</h3>
                    <div className="flex justify-between text-[11px] text-gray-500 mb-3">
                      <span>📅 {new Date(event.date).toLocaleDateString('en-BD', { month: 'short', day: 'numeric' })}</span>
                      <span>📍 {event.venue || event.location || 'TBA'}</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                      <span className="text-sm font-black text-green-400">{event.price === 0 ? 'Free' : `৳ ${event.price}`}</span>
                      <span className="text-[10px] font-bold" style={{ color: soldOut ? '#ef4444' : almostFull ? '#f97316' : '#22c55e' }}>
                        {soldOut ? '✗ Sold out' : almostFull ? `⚠ Only ${availableSeats} left` : `✓ ${availableSeats} available`}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {!loadingEvents && events.length > 6 && (
          <div className="text-center mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => router.push('/events')}
              className="px-10 py-4 rounded-full border border-white/10 text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/5 transition-all"
            >
              See all {events.length} events →
            </motion.button>
          </div>
        )}
      </section>

      {/* ── Testimonials ── */}
      <section className="relative z-20 px-10 md:px-24 py-16 bg-[#0a0a0a]">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-2">What AIUBians Say</p>
        <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Reviews</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111118] border border-white/[0.07] rounded-2xl p-6 hover:border-blue-500/20 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className={j < t.rating ? 'text-yellow-400' : 'text-gray-700'}>★</span>
                ))}
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-5 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-black text-blue-300">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-black">{t.name}</p>
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest">{t.dept} — AIUB</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="relative z-20 px-10 md:px-24 py-16 bg-[#0a0a0a]">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-2">Why EventMaster</p>
        <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111118] border border-white/[0.07] rounded-2xl p-6 hover:border-blue-500/30 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center text-xl mb-4">{feat.icon}</div>
              <h3 className="text-sm font-black uppercase tracking-wide mb-2">{feat.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative z-20 px-10 md:px-24 py-16 bg-[#0a0a0a]">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600/20 via-blue-500/10 to-blue-600/20 border border-blue-500/20 p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-3">Don't Miss Out</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
              Ready to Join the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">Experience?</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
              Create your account and start booking events today. It only takes 30 seconds.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(59,130,246,0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/register')}
              className="px-12 py-5 rounded-full bg-blue-500 hover:bg-blue-600 text-xs font-black uppercase tracking-widest transition-all"
            >
              Get Started — It's Free
            </motion.button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-20 border-t border-white/5 bg-[#0a0a0a] pt-20 pb-10 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <h2 className="text-2xl font-black uppercase italic mb-6">Event<span className="text-blue-500">Master</span></h2>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              The most advanced event management platform . Experience seamless booking and real-time seat reservation.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
                <span className="text-[10px] font-bold">FB</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
                <span className="text-[10px] font-bold">LI</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400 font-medium">
              <li><Link href="/faq" className="hover:text-white transition-colors">Help & FAQ</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-6">Contact</h4>
            <p className="text-sm text-gray-400 font-bold">support@eventmaster.com</p>
            <p className="text-[10px] text-gray-600 mt-2 uppercase tracking-widest leading-relaxed">
              American International University-Bangladesh (AIUB)<br />Kuril, Dhaka, Bangladesh
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 text-center">
          <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">© 2026 EventMaster | AIUB Project</p>
        </div>
      </footer>
    </div>
  );
}
