'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getCourseById, getCourseGradient, getCourseImage } from '@/lib/courses';
import RazorpayButton from '@/components/RazorpayButton';
import { createClient } from '@/lib/supabase-client';

export default function CourseDetailPage({ params }) {
  const resolvedParams = use(params);
  const course = getCourseById(resolvedParams.id);
  const [user, setUser] = useState(null);
  const [openModules, setOpenModules] = useState({});
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    getUser();
  }, []);

  const toggleModule = (index) => {
    setOpenModules(prev => ({ ...prev, [index]: !prev[index] }));
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Course Not Found</h1>
          <Link href="/courses" className="text-primary hover:underline">Back to Courses</Link>
        </div>
      </div>
    );
  }

  const c = course;

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-background">
          <Image 
            src={getCourseImage(c)} 
            alt="Course Background" 
            fill 
            className="object-cover opacity-60 mix-blend-screen mask-image-gradient-b blur-[1px]" 
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${getCourseGradient(c.category)} opacity-70 mix-blend-multiply`} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 py-20">
          <div className="flex flex-col justify-center space-y-6 fade-in-up">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-amber-500/5 rounded-xl border border-amber-500/20 prestige-glow flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                Prestige Badge
              </span>
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{c.series}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.02em] text-on-surface leading-[0.9]">
              {c.title.split('—')[0].trim()}
              {c.title.includes('—') && (
                <><br /><span className="text-primary text-3xl md:text-5xl">{c.title.split('—')[1].trim()}</span></>
              )}
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-xl leading-relaxed">{c.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              <RazorpayButton course={c} user={user} />
            </div>
            <div className="flex items-center gap-6 text-sm text-on-surface-variant">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> {c.hours} Hours</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">signal_cellular_alt</span> {c.difficulty}</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">play_lesson</span> {c.syllabus.length} Modules</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center justify-center fade-in-up-delay-1">
            <div className="glass ghost-border p-8 rounded-2xl border border-white/5 w-72 perspective-card">
              <div className="space-y-4">
                <div className="w-12 h-1 bg-primary rounded-full" />
                <h3 className="text-xl font-bold">Curriculum Focus</h3>
                <ul className="space-y-3 text-on-surface-variant text-sm">
                  {c.syllabus.slice(0, 4).map((m, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-primary">token</span>
                      {m.module}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 ghost-border-top">
                  <div className="text-amber-400 font-bold text-xs tracking-widest uppercase">Expert Led</div>
                  <div className="text-on-surface">
                    {c.originalPrice && c.price === 0 && (
                      <span className="line-through text-outline text-sm mr-2">₹{c.originalPrice}</span>
                    )}
                    ₹{c.price} • Lifetime Access
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About This Course */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-8 fade-in-up-delay-2">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight mb-4">About This Course</h2>
            {c.longDesc.map((p, i) => (
              <p key={i} className="text-on-surface-variant leading-relaxed" style={{ lineHeight: 1.6 }}>{p}</p>
            ))}
          </div>
          <div className="glass ghost-border rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6">What You&apos;ll Learn</h3>
            <ul className="space-y-4">
              {c.learnings.map((l, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5 text-lg">check_circle</span>
                  <span className="text-sm text-on-surface-variant">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Course Syllabus</h2>
              <p className="text-on-surface-variant">A comprehensive journey through {c.syllabus.length} modules.</p>
            </div>
            <div className="text-right">
              <span className="text-on-surface font-black text-4xl">{c.syllabus.length}</span>
              <span className="text-on-surface-variant block uppercase tracking-widest text-[10px] font-bold">Modules</span>
            </div>
          </div>
          <div className="space-y-4">
            {c.syllabus.map((m, i) => (
              <div key={i} className="group bg-surface-container-low hover:bg-surface-container rounded-xl transition-all duration-300 cursor-pointer" onClick={() => toggleModule(i)}>
                <div className="flex items-center justify-between p-6">
                  <div className="flex items-center gap-6">
                    <span className="text-primary/40 font-black text-2xl">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h4 className="text-lg font-bold">{m.module}</h4>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined transition-transform text-outline ${openModules[i] ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </div>
                <div className={`syllabus-module px-6 pb-0 ${openModules[i] ? 'open' : ''}`}>
                  <div className="pb-6 pl-12 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {m.lessons.map((l, j) => (
                      <div key={j} className="flex items-center gap-3 text-on-surface-variant text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assignments */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl font-bold tracking-tight mb-8">Assignments Preview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {c.assignments.map((a, i) => (
            <div key={i} className="glass ghost-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">assignment</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Task {i + 1}</span>
              </div>
              <p className="text-on-surface leading-relaxed text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>



      {/* Razorpay CTA */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-8">
        <div className="glass ghost-border rounded-2xl p-8 md:p-12 text-center max-w-xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Ready to Enroll?</h3>
          <p className="text-on-surface-variant mb-6">Secure your spot and get lifetime access to {c.title}</p>
          <div className="mb-4">
            <RazorpayButton course={c} user={user} />
          </div>
          <p className="text-xs text-on-surface-variant flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">lock</span>
            Secured by Razorpay • Instant Access
          </p>
        </div>
      </section>

      {/* Related Hackathons */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Related Hackathons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.hackathons.map((h, i) => (
              <div key={i} className="glass ghost-border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 course-card-hover">
                <div>
                  <h4 className="font-bold text-on-surface text-lg">{h}</h4>
                  <p className="text-sm text-on-surface-variant mt-1">Join this hackathon to apply your skills from {c.title.split('—')[0].trim()}</p>
                </div>
                <Link href="/hackathons" className="gradient-primary px-6 py-2 rounded-xl font-bold text-sm hover:brightness-110 transition-all whitespace-nowrap">
                  View Hackathon
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/courses" className="text-primary font-bold flex items-center gap-2 mx-auto hover:gap-3 transition-all justify-center">
              <span className="material-symbols-outlined">arrow_back</span>
              Back to All Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
