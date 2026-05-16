'use client';

import { useState } from 'react';

export default function AboutPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      {/* About Header */}
      <section className="pt-12 pb-16 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-4 block">About Us</span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-on-surface mb-6 leading-tight">
            Architecting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-700">Neural Future.</span>
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Discite AI was founded on the belief that AI isn&apos;t just a tool, but a medium for higher reasoning. We curate experiences that bridge the gap between abstract computation and human intuition.
          </p>
        </div>
      </section>

      {/* Philosophy Bento Grid */}
      <section className="bg-surface-container-low py-20 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our Philosophy</h2>
            <div className="w-24 h-1 bg-primary-container" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 glass p-10 rounded-2xl ghost-border flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="material-symbols-outlined text-primary mb-6 text-4xl">architecture</span>
                <h3 className="text-2xl font-semibold mb-4">Practical Mastery</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  We don&apos;t teach theory in isolation. Every course delivers hands-on skills you can apply immediately — from creating professional presentations with AI to building and deploying full applications.
                </p>
              </div>
            </div>
            <div className="glass ghost-border p-10 rounded-2xl flex flex-col justify-center items-center text-center">
              <div className="mb-6 w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-sm text-on-surface-variant">₹50,000 course quality at ₹199–₹599.</p>
            </div>
            <div className="glass ghost-border p-10 rounded-2xl">
              <span className="material-symbols-outlined text-primary mb-6">diversity_3</span>
              <h3 className="text-xl font-semibold mb-4">Community Driven</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Hackathons, team challenges, and a growing network of AI builders who support each other.</p>
            </div>
            <div className="md:col-span-2 glass p-10 rounded-2xl ghost-border relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-4">Accessible to All</h3>
                <p className="text-on-surface-variant leading-relaxed">4 course series from ₹199 to ₹599. Affordable, lifetime access, certificate included. No hidden fees, no subscriptions.</p>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[120px]">public</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-24 px-6 md:px-8 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8">Get In Touch</h2>
            <p className="text-on-surface-variant mb-10 text-lg leading-relaxed">
              Have questions about our courses, need corporate training, or want to partner on hackathons? We&apos;d love to hear from you.
            </p>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="mt-1 w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">mail</span>
                </div>
                <div>
                  <h4 className="text-amber-400 font-bold tracking-widest text-xs uppercase mb-2">Email</h4>
                  <a className="text-primary hover:underline" href="mailto:discitelearnAI@gmail.com">discitelearnAI@gmail.com</a>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="mt-1 w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">language</span>
                </div>
                <div>
                  <h4 className="text-amber-400 font-bold tracking-widest text-xs uppercase mb-2">Website</h4>
                  <p className="text-on-surface">discite.in</p>
                </div>
              </div>
              <div className="pt-6 border-t border-white/5 flex gap-8">
                <a className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">LinkedIn</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">X (Twitter)</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Instagram</a>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div className="glass p-10 md:p-12 rounded-2xl ghost-border shadow-2xl">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-10">
                <span className="material-symbols-outlined text-green-400 text-6xl mb-4">check_circle</span>
                <h3 className="text-2xl font-bold text-on-surface mb-2">Message Sent!</h3>
                <p className="text-on-surface-variant">Thank you for reaching out. We will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-primary hover:underline font-bold">Send another message</button>
              </div>
            ) : (
            <form onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const formData = new FormData(e.target);
              try {
                const response = await fetch('https://formsubmit.co/ajax/discitelearnAI@gmail.com', {
                  method: 'POST', 
                  body: formData 
                });
                
                if (response.ok) {
                  setSubmitted(true);
                  e.target.reset();
                } else {
                  throw new Error('Network response was not ok');
                }
              } catch (error) {
                alert('Something went wrong. Please try again.');
              } finally {
                setIsSubmitting(false);
              }
            }} className="space-y-6">
              <div>
                <input
                  className="w-full bg-transparent border-0 border-b border-surface-container-highest py-4 focus:ring-0 focus:border-primary focus:outline-none transition-colors placeholder:text-outline text-on-surface"
                  name="name" placeholder="Full Name" type="text" required
                />
              </div>
              <div>
                <input
                  className="w-full bg-transparent border-0 border-b border-surface-container-highest py-4 focus:ring-0 focus:border-primary focus:outline-none transition-colors placeholder:text-outline text-on-surface"
                  name="email" placeholder="Email Address" type="email" required
                />
              </div>
              <div>
                <select
                  className="w-full bg-transparent border-0 border-b border-surface-container-highest py-4 focus:ring-0 focus:border-primary focus:outline-none transition-colors text-outline"
                  name="subject"
                  required
                >
                  <option value="" className="bg-surface-container">Select Subject</option>
                  <option value="courses" className="bg-surface-container">Course Inquiry</option>
                  <option value="corporate" className="bg-surface-container">Corporate Training</option>
                  <option value="hackathon" className="bg-surface-container">Hackathon Partnership</option>
                  <option value="other" className="bg-surface-container">Other</option>
                </select>
              </div>
              <div>
                <textarea
                  className="w-full bg-transparent border-0 border-b border-surface-container-highest py-4 focus:ring-0 focus:border-primary focus:outline-none transition-colors placeholder:text-outline text-on-surface resize-none"
                  name="message" placeholder="Your message..." rows="4" required
                />
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl gradient-primary font-black tracking-tight text-lg shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
