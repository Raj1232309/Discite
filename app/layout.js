import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CertificateModal from '@/components/CertificateModal';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
  title: 'Discite AI | Master the Future of Intelligence',
  description: 'Premium AI education platform offering curated courses from beginner to advanced. Master Claude, Gemini, ChatGPT, build apps, websites, games with AI, and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="text-on-background min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="pt-20 flex-grow">
            {children}
          </main>
          <Footer />
          <CertificateModal />

        {/* AI Assistant Floating Button */}
        <div className="fixed bottom-8 right-8 z-50 group">
          <div className="relative">
            <div className="absolute bottom-full right-0 mb-3 bg-surface-container-highest text-on-surface text-xs font-medium px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg border border-white/10">
              AI Assistant — Coming Soon
              <div className="absolute top-full right-4 w-2 h-2 bg-surface-container-highest rotate-45 -mt-1 border-r border-b border-white/10" />
            </div>
            <button className="bg-blue-400/90 backdrop-blur-md rounded-full p-4 shadow-[0_0_40px_rgba(171,199,255,0.3)] border border-white/20 hover:scale-110 hover:brightness-110 transition-transform active:scale-90 duration-150 flex flex-col items-center gap-1 pulse-glow-anim cursor-pointer">
              <span className="material-symbols-outlined text-slate-900 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
            </button>
          </div>
        </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
