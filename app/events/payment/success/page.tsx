'use client';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState('Processing your payment...');

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    const seatId = searchParams.get('seatId');

    if (sessionId && seatId) {
      const confirmBooking = async () => {
        try {
          const res = await axios.get(
            `http://localhost:3000/events/payment/success?session_id=${sessionId}&seatId=${seatId}`
          );
          setStatus('Payment Successful! Your ticket has been sent to your email. 🎟️');
          setTimeout(() => router.push('/my-bookings'), 3000);
        } catch (err) {
          setStatus('Something went wrong while confirming your booking.');
        }
      };
      confirmBooking();
    }
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white p-6">
      <div className="bg-[#111] p-10 rounded-[2.5rem] border border-white/5 text-center shadow-2xl max-w-md">
        <div className="text-5xl mb-6">🎉</div>
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">{status}</h2>
        <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
          Please do not close this window.
        </p>
      </div>
    </div>
  );
}