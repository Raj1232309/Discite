'use client';

export default function HackathonCard({ hackathon, index }) {
  const h = hackathon;

  return (
    <div className={`fade-in-up perspective-card glass ghost-border rounded-2xl p-6 flex flex-col justify-between ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`} style={{ animationDelay: `${index * 0.15}s` }}>
      <div>
        <div className="flex justify-between items-start mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/5 px-3 py-1 rounded-xl border border-amber-500/10">
            {h.deadline}
          </span>
          {index === 0 && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-xl">
              Featured
            </span>
          )}
        </div>
        <h3 className="text-xl md:text-2xl font-bold mb-3">{h.name}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{h.desc}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {h.tags.map((t, i) => (
            <span key={i} className="text-xs font-medium text-primary px-2 py-1 rounded-lg bg-primary/5">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={h.link}
          target="_blank"
          className="gradient-primary font-bold px-6 py-3 rounded-xl text-sm text-center hover:brightness-110 transition-all"
        >
          Join Hackathon
        </a>
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert('Invite link copied!');
          }}
          className="bg-white/5 hover:bg-white/10 text-on-surface-variant px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">share</span>
          Invite Team
        </button>
      </div>
    </div>
  );
}
