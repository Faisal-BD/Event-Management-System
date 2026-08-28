'use client';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content:
      'We collect information you provide directly — such as your name, AIUB email address, and payment details during registration and booking. We also automatically collect usage data such as pages visited and actions taken on the platform to improve our services.',
  },
  {
    title: '2. How We Use Your Information',
    content:
      'Your information is used to manage your account, process ticket bookings and payments, send booking confirmations and event updates, and improve the EventMaster platform. We do not use your data for advertising purposes.',
  },
  {
    title: '3. Payment Data',
    content:
      'All payments are processed through a secure third-party payment gateway. EventMaster does not store your card numbers, mobile banking PINs, or any sensitive financial credentials on our servers.',
  },
  {
    title: '4. Data Sharing',
    content:
      'We do not sell, rent, or trade your personal information to any third parties. We may share anonymised, aggregated data for academic or institutional reporting purposes within AIUB. We may disclose information if required by law.',
  },
  {
    title: '5. Cookies',
    content:
      'EventMaster uses essential cookies to keep you logged in and maintain session state. We do not use tracking or advertising cookies. You can disable cookies in your browser settings, though some features may not function correctly.',
  },
  {
    title: '6. Data Security',
    content:
      'We implement industry-standard security measures including HTTPS encryption and secure token-based authentication to protect your data. While we take every precaution, no system is completely immune to security risks.',
  },
  {
    title: '7. Data Retention',
    content:
      'We retain your account and booking data for as long as your account is active or as needed to provide services. You may request deletion of your account and associated data by contacting support@eventmaster.com.',
  },
  {
    title: '8. Your Rights',
    content:
      'You have the right to access, correct, or delete the personal information we hold about you. To exercise these rights, contact us at support@eventmaster.com. We will respond to your request within 7 business days.',
  },
  {
    title: '9. Changes to This Policy',
    content:
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. Continued use of EventMaster after changes are posted means you accept the revised policy.',
  },
  {
    title: '10. Contact Us',
    content:
      'If you have any questions or concerns about this Privacy Policy, please reach out to us at support@eventmaster.com or visit American International University-Bangladesh, Kuril, Dhaka, Bangladesh.',
  },
];

export default function PrivacyPage() {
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
            Privacy<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-blue-600">Policy</span>
          </h1>
          <p className="text-gray-500 text-sm mb-14 leading-relaxed">
            Last updated: January 2026. Your privacy matters to us. This policy explains how EventMaster collects, uses, and protects your information.
          </p>

          <div className="space-y-8">
            {SECTIONS.map((sec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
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
