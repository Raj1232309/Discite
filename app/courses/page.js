'use client';

import { useState } from 'react';
import CourseCard from '@/components/CourseCard';
import { courses } from '@/lib/courses';

const filters = [
  { key: 'all', label: 'All Courses' },
  { key: 'free_courses', label: 'Free Tier' },
  { key: 'free', label: 'AI' },
  { key: 'productivity', label: 'Productivity' },
  { key: 'builder', label: 'Builder' },
  { key: 'advanced', label: 'Advanced' },
];

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? courses
    : activeFilter === 'free_courses'
      ? courses.filter(c => c.price === 0)
      : courses.filter(c => c.category === activeFilter);

  return (
    <div className="pt-12 pb-24 px-6 md:px-8 max-w-7xl mx-auto">
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-4 block">Course Marketplace</span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-on-surface mb-6 leading-tight">
              Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-700">AI Frontier.</span>
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              14 curated courses across 4 series — from mastering free AI tools to building full applications and understanding how AI actually works.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-outline">₹199 — ₹599</span>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto pb-6 gap-3 mb-8" style={{ scrollbarWidth: 'none' }}>
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-xl font-medium text-sm transition-all cursor-pointer ${
              activeFilter === f.key
                ? 'bg-primary-container text-on-primary-container font-semibold'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c, index) => (
          <CourseCard key={c.id} course={c} index={index} />
        ))}
      </div>
    </div>
  );
}
