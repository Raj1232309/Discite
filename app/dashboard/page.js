'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase-client';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('enrolled');
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      setUser(session.user);
      setLoading(false);
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-on-surface-variant">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'enrolled', label: 'Enrolled Courses' },
    { key: 'assignments', label: 'Assignments' },
    { key: 'hackathon-bookmarks', label: 'Hackathon Bookmarks' },
  ];

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student';

  return (
    <div className="pt-12 pb-20 px-6 md:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Welcome Header */}
      <section className="mb-12 fade-in-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-bold mb-3 block">Student Dashboard</span>
            <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter">Welcome back, {userName}</h1>
          </div>
          <div className="flex gap-4">
          </div>
        </div>
      </section>

      {/* Dashboard Tabs */}
      <div className="flex flex-wrap gap-6 mb-10 border-b border-white/5 pb-2 fade-in-up-delay-1">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 px-1 transition-all cursor-pointer ${
              activeTab === tab.key
                ? 'text-blue-200 border-b-2 border-blue-400 font-semibold'
                : 'text-slate-500 hover:text-blue-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start fade-in-up-delay-2">
        <div className="lg:col-span-2 space-y-6">
          {/* Enrolled Courses Tab */}
          {activeTab === 'enrolled' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Active Courses</h2>
                <span className="text-on-surface-variant text-sm font-medium">0 enrolled</span>
              </div>
              <div className="space-y-4">
                <div className="glass ghost-border rounded-xl p-6 text-center text-on-surface-variant py-12">
                  <span className="material-symbols-outlined text-4xl mb-4 opacity-50">school</span>
                  <p>You haven't enrolled in any courses yet.</p>
                  <Link href="/courses" className="text-primary mt-4 inline-block font-bold hover:underline">Explore Courses</Link>
                </div>
              </div>
            </div>
          )}

          {/* Assignments Tab */}
          {activeTab === 'assignments' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Assignments</h2>
              <div className="space-y-4">
                <div className="glass ghost-border rounded-xl p-6 text-center text-on-surface-variant py-12">
                  <span className="material-symbols-outlined text-4xl mb-4 opacity-50">assignment</span>
                  <p>You don't have any pending assignments.</p>
                  <Link href="/courses" className="text-primary mt-4 inline-block font-bold hover:underline">Explore Courses</Link>
                </div>
              </div>
            </div>
          )}

          {/* Hackathon Bookmarks Tab */}
          {activeTab === 'hackathon-bookmarks' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Bookmarked Hackathons</h2>
              <div className="space-y-4">
                <div className="glass ghost-border rounded-xl p-6 text-center text-on-surface-variant py-12">
                  <span className="material-symbols-outlined text-4xl mb-4 opacity-50">emoji_events</span>
                  <p>You haven't bookmarked any hackathons yet.</p>
                  <Link href="/hackathons" className="text-primary mt-4 inline-block font-bold hover:underline">Explore Hackathons</Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          <div className="glass ghost-border rounded-xl p-6">
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest text-on-surface-variant">Quick Stats</h3>
            <div className="space-y-4">
              {[
                { label: 'Courses Enrolled', value: '0', color: 'text-primary' },
                { label: 'Completed', value: '0', color: 'text-amber-400' },
              ].map((s, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-on-surface-variant text-sm">{s.label}</span>
                  <span className={`font-bold ${s.color}`}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass ghost-border rounded-xl p-6">
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest text-on-surface-variant">Upcoming Deadlines</h3>
            <div className="text-center text-on-surface-variant py-6">
              <span className="material-symbols-outlined text-3xl mb-2 opacity-50">calendar_today</span>
              <p className="text-sm">No upcoming deadlines.</p>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
