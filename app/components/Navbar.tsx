'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const userRole = localStorage.getItem('role');
    setRole(userRole);
  }, [pathname]);

  if (pathname === '/') return null;

  const handleLogout = () => {
    localStorage.clear();
    router.push('/');
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const navLinks = [
    { name: 'My Bookings', href: '/my-bookings', show: role === 'users' },
    { name: 'Add Event', href: '/events/create', show: role === 'admin' },
    { name: 'All Bookings', href: '/admin/bookings', show: role === 'admin' },
    { name: 'Users', href: '/admin/users', show: role === 'admin' },
  ];

  return (
    <nav className="sticky top-0 z-[1000] flex justify-between items-center px-12 py-5 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="text-2xl font-black bg-gradient-to-r from-blue-500 to-white bg-clip-text text-transparent cursor-pointer tracking-tighter uppercase"
        onClick={() => router.push('/')}
      >
        EventMaster
      </motion.div>

      
      <div className="flex gap-8 items-center">
        {navLinks.map((link) => link.show && (
          <Link
            key={link.href}
            href={link.href}
            className={`relative text-xs font-bold uppercase tracking-widest transition-colors ${
              pathname === link.href ? 'text-white' : 'text-gray-500 hover:text-white'
            }`}
          >
            {link.name}
            {pathname === link.href && (
              <motion.div
                layoutId="underline"
                className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-500"
              />
            )}
          </Link>
        ))}

        <AnimatePresence mode="wait">
          {role ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-6 border-l border-white/10 pl-8"
            >
              <span className="text-[10px] font-black bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full uppercase tracking-widest">
                {role}
              </span>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#dc2626', color: '#fff' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-6 py-2 bg-white text-black rounded-full text-xs font-black uppercase transition-all"
              >
                Logout
              </motion.button>
            </motion.div>
          ) : (
            !['/login', '/register'].includes(pathname) && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => router.push('/login')}
                className="px-8 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20"
              >
                Login
              </motion.button>
            )
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
