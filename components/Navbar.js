'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase-client';
import { useTheme } from '@/components/ThemeProvider';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/');
  };

  const navLinks = [
    { href: '/courses', label: 'Courses', key: 'courses' },
    { href: '/hackathons', label: 'Hackathons', key: 'hackathons' },
    { href: '/dashboard', label: 'Dashboard', key: 'dashboard' },
    { href: '/about', label: 'About', key: 'about' },
  ];

  const isActive = (href) => {
    if (href === '/courses') return pathname.startsWith('/courses');
    return pathname === href;
  };

  return (
    <nav id="main-nav" className="nav-glass fixed top-0 w-full z-50 border-b border-white/10 shadow-[0_8px_32px_0_rgba(68,143,255,0.06)]">
      <div className="flex justify-between items-center px-6 md:px-8 h-20 w-full max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-xl font-black tracking-tighter text-blue-200 hover:text-blue-100 transition-colors">
          Discite AI
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-10 tracking-tight">
          {navLinks.map(link => (
            <Link
              key={link.key}
              href={link.href}
              className={`nav-link cursor-pointer ${
                isActive(link.href)
                  ? 'active-nav text-blue-100'
                  : 'text-slate-400 hover:text-blue-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Auth Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-3 justify-end">
            {loading ? (
              <div className="w-32 h-8 rounded-xl bg-white/5 animate-pulse" />
            ) : user ? (
              <>
                <span className="text-[11px] font-bold text-blue-200/80 truncate max-w-[120px]">
                  {user.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-surface-container hover:bg-surface-container-highest px-4 py-2 rounded-xl text-sm font-bold border border-white/5 transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-slate-300 hover:text-white px-3 py-2 font-bold text-sm transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 px-5 py-2 rounded-xl font-bold text-sm border border-blue-600/20 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Explore Courses CTA */}
          <Link
            href="/courses"
            className="gradient-primary px-5 py-2 rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all text-sm"
          >
            Explore Courses
          </Link>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Toggle Theme"
          >
            <span className="material-symbols-outlined text-amber-400">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container-low border-t border-white/5 px-6 py-4 space-y-3">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2 text-on-surface-variant hover:text-primary">Home</Link>
          {navLinks.map(link => (
            <Link
              key={link.key}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-on-surface-variant hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/5 space-y-3">
            {user ? (
              <>
                <div className="text-xs font-bold text-blue-200/80 truncate flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">account_circle</span>
                  {user.email}
                </div>
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="w-full bg-surface-container hover:bg-surface-container-highest px-4 py-3 rounded-xl text-sm font-bold border border-white/5 transition-colors text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full bg-surface-container hover:bg-surface-container-highest px-4 py-3 rounded-xl font-bold text-sm border border-white/5 transition-colors text-left"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 px-4 py-3 rounded-xl font-bold text-sm border border-blue-600/20 transition-all text-left"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
