'use client';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content:
      'By accessing or using EventMaster, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform. These terms apply to all users including students, faculty, and staff of American International University-Bangladesh (AIUB).',
  },
  {
    title: '2. Eligibility',
    content:
      'EventMaster is intended for use by members of the AIUB community. You must have a valid AIUB email address to register. By creating an account, you confirm that all information you provide is accurate and up to date.',
  },
  {
    title: '3. Ticket Booking & Payment',
    content:
      'All ticket bookings are subject to availability. Payments must be completed within the seat lock window (10 minutes) to confirm a booking. EventMaster uses a secure third-party payment gateway. We do not store your card or banking credentials.',
  },
  {
    title: '4. Cancellations & Refunds',
    content:
      'Cancellation requests must be submitted at least 48 hours before the event start time. Approved refunds will be processed within 3–5 business days. EventMaster reserves the right to cancel or reschedule events; affected users will be notified and refunded in full.',
  },
  {
    title: '5. User Conduct',
    content:
      'You agree not to misuse the platform, including attempting to bypass seat locks, submitting fraudulent bookings, or harassing other users. Violations may result in immediate account suspension without prior notice.',
  },
  {
    title: '6. Intellectual Property',
    content:
      'All content on EventMaster — including logos, design, and text — is the property of the EventMaster team and AIUB. You may not reproduce or distribute any content without explicit written permission.',
  },
  {
    title: '7. Limitation of Liability',
    content:
      'EventMaster is provided on an "as is" basis. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform, including event cancellations beyond our control.',
  },
  {
    title: '8. Changes to Terms',
    content:
      'We reserve the right to update these Terms of Service at any time. Continued use of the platform after changes are posted constitutes acceptance of the revised terms. We will notify users of significant changes via email.',
  },
  {
    title: '9. Contact',
    content:
      'For any questions about these Terms of Service, contact us at support@eventmaster.com or visit us at American International University-Bangladesh, Kuril, Dhaka, Bangladesh.',
  },
];

export default function TermsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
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
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-3">Legal</p>
          <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 leading-none">
            Terms of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-blue-600">Service</span>
          </h1>
          <p className="text-gray-500 text-sm mb-14 leading-relaxed">
            Last updated: January 2026. Please read these terms carefully before using EventMaster.
          </p>

          <div className="space-y-8">
            {SECTIONS.map((sec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-l-2 border-blue-500/30 pl-6"
              >
                <h2 className="text-sm font-black uppercase tracking-wide text-white mb-3">{sec.title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{sec.content}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">© 2026 EventMaster | AIUB Project</p>
      </footer>
    </div>
  );
}
