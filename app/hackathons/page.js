import HackathonCard from '@/components/HackathonCard';
import { hackathons } from '@/lib/hackathons';

export const metadata = {
  title: 'Hackathons | Discite AI',
  description: 'Join AI hackathons, build products in weekends, and win prizes. Apply your AI skills in real-world scenarios.',
};

export default function HackathonsPage() {
  return (
    <div className="pt-12 pb-24 px-6 md:px-8 max-w-7xl mx-auto">
      <header className="mb-12 fade-in-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-4 block">Competitions</span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-on-surface mb-6 leading-tight">
              AI Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-700">Challenges.</span>
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Apply your skills in real-world scenarios. Join hackathons, build products in weekends, and win prizes from our partners.
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-up-delay-1">
        {hackathons.map((h, i) => (
          <HackathonCard key={i} hackathon={h} index={i} />
        ))}
      </div>
    </div>
  );
}
