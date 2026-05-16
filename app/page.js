import SplineBackground from '@/components/SplineBackground';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div id="page-landing">
      {/* Hero Section with 3D Spline Background */}
      <section className="hero-3d relative min-h-screen flex items-center px-6 md:px-8 overflow-visible">
        <SplineBackground />
        <div className="hero-content-wrapper max-w-7xl mx-auto w-full py-32 lg:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md fade-in-up">
              <span className="material-symbols-outlined text-amber-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              <span className="text-amber-400 text-[10px] font-bold uppercase tracking-[0.2em]">Prestige AI Training</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-[-0.03em] text-on-background leading-[0.9] mb-8 fade-in-up-delay-1">
              Master the <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-400 to-cyan-300">Future of</span> <br />Intelligence
            </h1>
            <p className="text-blue-100/50 text-lg md:text-xl leading-relaxed max-w-xl mb-12 fade-in-up-delay-2" style={{ lineHeight: 1.7 }}>
              Bespoke AI education for the modern architect. Executive-grade curriculum designed to transform how you work, build, and think — powered by sovereign intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 fade-in-up-delay-3">
              <Link href="/courses" className="btn-glow gradient-primary text-slate-950 px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_0_60px_rgba(68,143,255,0.25)] hover:scale-105 hover:shadow-[0_0_80px_rgba(68,143,255,0.4)] transition-all duration-500 text-center">
                Explore Courses
              </Link>
              <Link href="/about" className="px-10 py-5 rounded-2xl text-lg font-bold border border-white/10 text-on-background/80 hover:bg-white/5 hover:border-white/20 hover:text-on-background transition-all duration-500 backdrop-blur-sm text-center">
                Learn More
              </Link>
            </div>
          </div>

          {/* Floating Glass Cards */}
          <div className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 pointer-events-none" style={{ zIndex: 15 }}>
            <div className="glass ghost-border p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] float-anim mb-5 w-64 border border-white/[0.06]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-400 text-lg">psychology</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-on-background">Mastering Claude</div>
                  <div className="text-[10px] text-on-surface-variant font-bold">AI Series • ₹199</div>
                </div>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 w-[72%]" />
              </div>
            </div>
            <div className="glass ghost-border p-6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] float-anim-slow w-56 ml-12 border border-white/[0.06]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                  <span className="material-symbols-outlined text-amber-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-on-background">Build Apps with AI</div>
                  <div className="text-[10px] text-on-surface-variant font-bold">Builder Series</div>
                </div>
              </div>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-amber-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights Marquee */}
      <section className="landing-solid-bg py-6 bg-surface-container-low/80 overflow-hidden border-t border-b border-white/[0.04]">
        <div className="flex gap-12 marquee-scroll whitespace-nowrap px-8">
          {['Mastering Claude', 'Build Websites with AI', 'Prompt Engineering', 'AI for Stock Market', 'Build Games with AI', 'AI Agents', 'Mastering Gemini', 'AI for Research',
            'Mastering Claude', 'Build Websites with AI', 'Prompt Engineering', 'AI for Stock Market', 'Build Games with AI', 'AI Agents', 'Mastering Gemini', 'AI for Research'
          ].map((text, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="text-on-surface-variant/50 text-sm font-bold tracking-widest uppercase">{text}</span>
              <span className="text-primary/30">◆</span>
            </span>
          ))}
        </div>
      </section>

      {/* Featured Courses Bento Grid */}
      <section className="landing-solid-bg py-24 md:py-32 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface mb-4">Curated Curriculums</h2>
          <div className="w-24 h-1 bg-primary" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Card */}
          <Link href="/courses/13" className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-surface-container-low ghost-border p-8 md:p-10 hover:bg-surface-container-high transition-all duration-500 cursor-pointer course-card-hover">
            <div className="absolute top-0 right-0 p-6">
              <span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-xl">Advanced Series</span>
            </div>
            <div className="max-w-md">
              <h3 className="text-2xl md:text-3xl font-bold text-on-surface mb-4">Prompt Engineering Masterclass</h3>
              <p className="text-on-surface-variant mb-6 leading-relaxed">The art of linguistic precision in the age of generative models. Master zero-shot, few-shot, and chain-of-thought reasoning frameworks.</p>
              <div className="flex items-center gap-4 text-primary font-bold group-hover:gap-6 transition-all cursor-pointer">
                <span>View Course Details</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
            <div className="mt-8 w-full h-48 md:h-64 rounded-xl overflow-hidden relative flex items-center justify-center">
              <Image src="/images/courses/Prompt Engineering.jpg" alt="Prompt Engineering" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </Link>
          {/* Small Card 1 */}
          <Link href="/courses/0" className="group relative overflow-hidden bg-surface-container-low ghost-border p-8 rounded-2xl flex flex-col justify-end hover:bg-surface-container-high transition-all duration-500 cursor-pointer course-card-hover aspect-[4/5] md:aspect-auto">
            <div className="absolute inset-0 z-0">
               <Image src="/images/courses/Mastering Claude — Projects and Skills.png" alt="Mastering Claude" fill className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-screen mask-image-gradient-b" />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-xl font-bold text-on-surface mb-2">Mastering Claude</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Projects & Skills mastery for Anthropic&apos;s powerful model.</p>
              <div className="mt-8 flex justify-between items-center">
                <span className="text-xs text-on-surface-variant font-bold">₹199 • AI Series</span>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <span className="material-symbols-outlined text-white">arrow_forward</span>
                </div>
              </div>
            </div>
          </Link>
          {/* Small Card 2 */}
          <Link href="/courses/6" className="group relative overflow-hidden bg-surface-container-low ghost-border p-8 rounded-2xl flex flex-col justify-end hover:bg-surface-container-high transition-all duration-500 cursor-pointer course-card-hover aspect-[4/5] md:aspect-auto">
            <div className="absolute inset-0 z-0">
               <Image src="/images/courses/Build Websites Using AI — No Code.png" alt="Build Websites" fill className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-screen mask-image-gradient-b" />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-xl font-bold text-on-surface mb-2">Build Websites Using AI</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">No code required. Design and deploy professional sites with AI.</p>
              <div className="mt-8 flex justify-between items-center">
                <span className="text-xs text-on-surface-variant font-bold">₹499 • Builder</span>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <span className="material-symbols-outlined text-white">arrow_forward</span>
                </div>
              </div>
            </div>
          </Link>
          {/* Stats Banner */}
          <div className="md:col-span-2 bg-gradient-to-r from-indigo-800/20 to-transparent ghost-border p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-black text-on-surface tracking-tighter">14</div>
                <div className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Expert Courses</div>
              </div>
              <div>
                <div className="text-3xl font-black text-on-surface tracking-tighter">₹199</div>
                <div className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Starting At</div>
              </div>
              <div>
                <div className="text-3xl font-black text-on-surface tracking-tighter">4</div>
                <div className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Series</div>
              </div>
            </div>
            <Link href="/courses" className="text-on-surface hover:text-primary transition-colors flex items-center gap-2 cursor-pointer">
              <span className="font-bold">Browse All Courses</span>
              <span className="material-symbols-outlined">chevron_right</span>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="landing-solid-bg bg-surface-container-low py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface mb-4">How It Works</h2>
            <div className="w-24 h-1 bg-primary" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'login', num: '01', title: 'Login', desc: 'Sign in with your Google account to access the full platform and track your learning journey.', color: 'primary' },
              { icon: 'school', num: '02', title: 'Enroll', desc: 'Choose from 14 expert-crafted courses across 4 series. Pay once, learn forever with lifetime access.', color: 'amber-400' },
              { icon: 'workspace_premium', num: '03', title: 'Learn & Earn Certificate', desc: 'Complete modules, submit assignments, and earn a verifiable digital certificate of completion.', color: 'primary', fill: true },
            ].map((step, i) => (
              <div key={i} className="glass ghost-border p-10 rounded-2xl text-center group hover:bg-surface-container transition-all duration-500 course-card-hover">
                <div className={`w-20 h-20 mx-auto rounded-2xl ${i === 1 ? 'bg-amber-500/10 group-hover:bg-amber-500/20' : 'bg-primary/10 group-hover:bg-primary/20'} flex items-center justify-center mb-6 transition-colors`}>
                  <span className={`material-symbols-outlined ${i === 1 ? 'text-amber-400' : 'text-primary'} text-3xl`} style={step.fill ? { fontVariationSettings: "'FILL' 1" } : {}}>
                    {step.icon}
                  </span>
                </div>
                <div className="text-primary text-4xl font-black mb-4 opacity-20">{step.num}</div>
                <h4 className="text-xl font-bold text-on-surface mb-3">{step.title}</h4>
                <p className="text-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="landing-solid-bg py-24 md:py-32 px-6 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface max-w-md">Trusted by Learners Worldwide</h2>
          <p className="text-on-surface-variant max-w-xs md:text-right">Join thousands of students mastering AI with Discite AI.</p>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x" style={{ scrollbarWidth: 'none' }}>
          {[
            { quote: '"The Prompt Engineering Masterclass changed how I approach AI completely. Worth every rupee."', name: 'Arjun Reddy', role: 'Software Engineer, Bangalore', initials: 'AR' },
            { quote: '"Built my first AI-powered webapp after completing the Builder Series. The no-code approach is brilliant."', name: 'Priya Sharma', role: 'Entrepreneur, Mumbai', initials: 'PS' },
            { quote: '"The AI for Stock Market course gave me practical tools I use daily. Incredible ROI for just ₹599."', name: 'Vikram Khanna', role: 'Financial Analyst, Delhi', initials: 'VK' },
          ].map((t, i) => (
            <div key={i} className="snap-center shrink-0 w-full md:w-[420px] bg-surface-container ghost-border p-10 rounded-2xl">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="material-symbols-outlined text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface text-lg leading-relaxed mb-8">{t.quote}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/40 to-amber-500/40 flex items-center justify-center text-on-surface font-bold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-on-surface">{t.name}</div>
                  <div className="text-xs text-on-surface-variant">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="landing-solid-bg px-6 md:px-8 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-900 p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 to-indigo-900/80" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">Start Your AI Journey Today</h2>
            <p className="text-white/80 text-lg mb-10">14 courses. 4 series. From ₹199. Transform how you work with artificial intelligence.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/courses" className="bg-slate-950 text-white px-10 py-5 rounded-xl font-bold hover:scale-105 transition-all duration-300">
                Browse All Courses
              </Link>
              <Link href="/about" className="bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-xl font-bold border border-white/20 hover:bg-white/20 transition-all duration-300">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
