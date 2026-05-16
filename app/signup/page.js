'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase-client';
import GoogleSignInButton from '@/components/GoogleSignInButton';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      alert('Success! Please check your email for the confirmation link.');
      router.push('/login');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-indigo-900/5 opacity-50" />
      <div className="glass p-10 md:p-12 rounded-2xl ghost-border-top shadow-2xl max-w-md w-full relative z-10 border border-white/5">
        <h2 className="text-3xl font-black mb-2 text-center text-on-surface">Create Account</h2>
        <p className="text-on-surface-variant text-sm mb-8 text-center">Join thousands mastering AI right now.</p>

        {/* Google Sign In */}
        <div className="mb-6">
          <GoogleSignInButton />
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="h-px bg-white/10 flex-1" />
          <span className="text-xs text-on-surface-variant font-medium">or sign up with email</span>
          <div className="h-px bg-white/10 flex-1" />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6 text-center shadow-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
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
              minLength={6}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 mt-4 rounded-xl gradient-primary font-black tracking-tight text-lg shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-on-surface-variant">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-blue-300 font-bold cursor-pointer transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
