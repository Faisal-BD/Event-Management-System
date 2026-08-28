import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar"; // পাথ চেক করে নিবেন

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EventMaster - AIUB Project",
  description: "Manage and Book Events Easily",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#121212] text-white">
        <Navbar />
        {/* মেইন কন্টেন্ট যাতে নেভবারের নিচে না ঢাকা পড়ে তাই flex-1 দেয়া হয়েছে */}
        <main className="flex-1">
          {children}
        </main>
        
        {/* --- FOOTER --- */}
        <footer className="py-6 text-center border-t border-[#333] bg-[#1e1e1e] text-gray-400 text-sm">
          © 2026 EventMaster | American International University-Bangladesh (AIUB)
        </footer>
      </body>
    </html>
  );
}