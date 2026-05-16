'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase-client';
import GoogleSignInButton from '@/components/GoogleSignInButton';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      router.push('/dashboard');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(resetEmail, {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    if (resetError) {
      alert('Error: ' + resetError.message);
    } else {
      setResetSuccess(true);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-900/5 opacity-50" />
      <div className="glass p-10 md:p-12 rounded-2xl ghost-border-top shadow-2xl max-w-md w-full relative z-10 border border-white/5">
        <h2 className="text-3xl font-black mb-2 text-center text-on-surface">Welcome Back</h2>
        <p className="text-on-surface-variant text-sm mb-8 text-center">Enter your details to access your dashboard.</p>

        {/* Google Sign In */}
        <div className="mb-6">
          <GoogleSignInButton />
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="h-px bg-white/10 flex-1" />
          <span className="text-xs text-on-surface-variant font-medium">or sign in with email</span>
          <div className="h-px bg-white/10 flex-1" />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6 text-center shadow-lg">
            {error}
          </div>
        )}

        {!showForgot ? (
          <>
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-all shadow-inner"
                  placeholder="you@domain.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-low border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-all shadow-inner"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-4 rounded-xl gradient-primary font-black tracking-tight text-lg shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
            <div className="mt-4 text-center">
              <button onClick={() => setShowForgot(true)} className="text-xs font-bold text-on-surface-variant hover:text-primary cursor-pointer transition-colors">
                Forgot Password?
              </button>
            </div>
            <p className="mt-8 text-center text-sm text-on-surface-variant">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-primary hover:text-blue-300 font-bold cursor-pointer transition-colors">
                Sign up
              </Link>
            </p>
          </>
        ) : (
          <div className="mt-2 text-center">
            <p className="text-on-surface-variant text-xs mb-4">Enter your email and we&apos;ll send you a password reset link.</p>
            {resetSuccess && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-xs p-3 rounded-lg mb-4 shadow-lg">
                Link sent! Check your inbox.
              </div>
            )}
            <form onSubmit={handleForgotPassword} className="space-y-3">
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full bg-surface-container-low border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-all shadow-inner text-sm"
                placeholder="you@domain.com"
                required
              />
              <button type="submit" className="w-full py-3 rounded-xl bg-surface-container-highest text-on-surface font-bold text-sm shadow-lg hover:bg-white/10 active:scale-95 transition-all cursor-pointer">
                Send Reset Link
              </button>
            </form>
            <button onClick={() => { setShowForgot(false); setResetSuccess(false); }} className="mt-4 text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
