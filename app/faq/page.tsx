'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const FAQS = [
  {
    q: 'How do I book a ticket?',
    a: 'Browse events from the Events page, select your preferred seat on the interactive seat map, and click "Confirm & Pay". You will receive a QR-coded ticket instantly after payment.',
  },
  {
    q: 'Can I cancel or refund my booking?',
    a: 'Cancellations must be requested at least 48 hours before the event. Refunds are processed within 3–5 business days to your original payment method. Contact support@eventmaster.com to initiate a cancellation.',
  },
  {
    q: 'How do I get my ticket after payment?',
    a: 'After successful payment, your QR-coded ticket is available instantly in the "My Bookings" section. You can also download it as a PDF anytime.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept all major mobile banking methods including bKash, Nagad, and Rocket, as well as credit/debit cards through our secure payment gateway.',
  },
  {
    q: 'Can I change my seat after booking?',
    a: 'Seat changes are not available after a booking is confirmed. If you need assistance, please contact our support team as early as possible.',
  },
  {
    q: 'Who can use EventMaster?',
    a: 'EventMaster is the official event management platform for students, faculty, and staff of American International University-Bangladesh (AIUB).',
  },
  {
    q: 'How do I report an issue with an event?',
    a: 'You can rate and review any event you have attended through the My Bookings page. For urgent issues, contact us directly at support@eventmaster.com.',
  },
  {
    q: 'Is my personal data safe?',
    a: 'Yes. We follow industry-standard security practices to protect your data. We never sell your personal information to third parties. See our Privacy Policy for full details.',
  },
];

export default function FAQPage() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Ambient glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/15 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar */}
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
          <button onClick={() => router.push('/login')} className="text-[10px] font-black uppercase tracking-widest px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
            Login
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-40 pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-3">Support</p>
          <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 leading-none">
            Help &<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-blue-600">FAQ</span>
          </h1>
          <p className="text-gray-500 text-sm mb-14 max-w-lg leading-relaxed">
            Find answers to the most common questions about EventMaster. Can't find what you're looking for? Email us at{' '}
            <a href="mailto:support@eventmaster.com" className="text-blue-400 hover:underline">support@eventmaster.com</a>.
          </p>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left group"
                >
                  <span className="text-sm font-bold group-hover:text-blue-300 transition-colors pr-4">{faq.q}</span>
                  <span className={`text-blue-500 text-lg transition-transform duration-300 flex-shrink-0 ${openIndex === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/[0.05] pt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">© 2026 EventMaster | AIUB Project</p>
      </footer>
    </div>
  );
}
