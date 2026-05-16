'use client';

import { useState } from 'react';
import Script from 'next/script';
import { createClient } from '@/lib/supabase-client';

export default function RazorpayButton({ course, user }) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!user) {
      window.location.href = '/signup';
      return;
    }

    if (course.price === 0) {
      alert(`Successfully enrolled in ${course.title} for free!`);
      return;
    }

    setLoading(true);

    try {
      // Create order on server
      const res = await fetch('/api/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: course.price,
          courseId: course.id,
          courseTitle: course.title,
        }),
      });

      const data = await res.json();

      if (data.error) {
        alert('Payment initialization failed. Please try again.');
        setLoading(false);
        return;
      }

      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: 'Discite AI',
        description: course.title,
        order_id: data.orderId,
        handler: function (response) {
          alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}\n\nYou are now enrolled in ${course.title}.`);
          // In production, verify payment on server and update enrollment
        },
        prefill: {
          email: user.email,
        },
        theme: {
          color: '#2563eb',
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setLoading(false);
    } catch (error) {
      console.error('Payment error:', error);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <a
        href="/signup"
        className="bg-blue-600/10 text-blue-400 border border-blue-600/20 font-black px-10 py-5 rounded-xl shadow-lg hover:bg-blue-600/20 transition-all active:scale-95 text-lg flex items-center gap-2 cursor-pointer"
      >
        <span className="material-symbols-outlined text-sm">lock</span>
        Sign Up to Enroll
      </a>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <button
        onClick={handlePayment}
        disabled={loading}
        className="gradient-primary font-black px-10 py-5 rounded-xl shadow-lg hover:brightness-110 transition-all active:scale-95 text-lg cursor-pointer disabled:opacity-50"
      >
        {loading ? 'Processing...' : (course.price === 0 ? 'Enroll for Free' : `Enroll Now — ₹${course.price}`)}
      </button>
    </>
  );
}
