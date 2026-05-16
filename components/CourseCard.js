'use client';

import Link from 'next/link';
import Image from 'next/image';
import { getCourseGradient, getDifficultyColor, getCourseImage } from '@/lib/courses';

export default function CourseCard({ course, index = 0 }) {
  const c = course;

  return (
    <Link
      href={`/courses/${c.id}`}
      className="group relative flex flex-col glass rounded-2xl overflow-hidden ghost-border-top course-card-hover cursor-pointer fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={`aspect-video relative overflow-hidden flex items-center justify-center`}>
        <Image
          src={getCourseImage(c)}
          alt={c.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/20 mix-blend-multiply`} />
        
        <div className="absolute top-4 left-4 bg-background/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-lg">
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface">
            {c.series.split('—')[0].trim()}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3 gap-2">
          <h3 className="text-lg font-bold text-on-surface leading-snug">{c.title}</h3>
          <div className="flex flex-col items-end">
            {c.originalPrice && c.price === 0 && (
              <span className="text-outline text-xs line-through">₹{c.originalPrice}</span>
            )}
            <span className="text-primary font-black whitespace-nowrap">₹{c.price}</span>
          </div>
        </div>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">
          {c.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-outline text-xs">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span>{c.hours} Hours</span>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-lg ${getDifficultyColor(c.difficulty)}`}>
              {c.difficulty}
            </span>
          </div>
          <span className="text-sm font-bold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
            Enroll <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
