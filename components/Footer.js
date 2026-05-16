import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 w-full py-16 px-6 md:px-8 mt-auto border-t border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-7xl mx-auto leading-relaxed text-slate-400">
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="text-lg font-bold text-blue-600">Discite AI</div>
          <p className="text-sm text-slate-500">
            Premium AI education platform. 14 expert-crafted courses to master the future of intelligence.
          </p>
        </div>
        <div>
          <h5 className="text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">Platform</h5>
          <ul className="space-y-3 text-sm">
            <li><Link href="/courses" className="hover:text-blue-200 transition-colors">Courses</Link></li>
            <li><Link href="/hackathons" className="hover:text-blue-200 transition-colors">Hackathons</Link></li>
            <li><Link href="/dashboard" className="hover:text-blue-200 transition-colors">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">Company</h5>
          <ul className="space-y-3 text-sm">
            <li><Link href="/about" className="hover:text-blue-200 transition-colors">About</Link></li>
            <li><a href="#" className="hover:text-blue-200 transition-colors cursor-pointer">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-200 transition-colors cursor-pointer">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">Connect</h5>
          <ul className="space-y-3 text-sm">
            <li><Link href="/about" className="hover:text-blue-200 transition-colors">Contact Us</Link></li>
            <li><a href="#" className="hover:text-blue-200 transition-colors cursor-pointer">Newsletter</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 text-center md:text-left">
        <p className="text-xs text-slate-600">© 2026 Discite AI. All rights reserved.</p>
      </div>
    </footer>
  );
}
