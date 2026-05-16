'use client';

import { useState } from 'react';

export default function CertificateModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [courseName, setCourseName] = useState('');

  // Expose global function for other components to call
  if (typeof window !== 'undefined') {
    window.showCertificateModal = (name) => {
      setCourseName(name);
      setIsOpen(true);
    };
  }

  if (!isOpen) return null;

  const certId = 'DISCITE-' + Math.random().toString(36).substr(2, 8).toUpperCase();
  const date = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div
      id="certificate-modal"
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}
    >
      <div className="bg-surface-container max-w-3xl w-full rounded-2xl p-2 relative">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="bg-background rounded-xl p-8 md:p-12">
          <div className="certificate-border p-8 md:p-12 text-center">
            <div className="mb-6">
              <span className="material-symbols-outlined text-amber-400 text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                workspace_premium
              </span>
            </div>
            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">Certificate of Completion</p>
            <h2 className="text-3xl md:text-4xl font-black text-on-surface mb-1">Discite AI</h2>
            <p className="text-on-surface-variant text-sm mb-6">Discite AI Education Platform</p>
            <div className="w-20 h-0.5 bg-amber-400/40 mx-auto mb-8" />
            <p className="text-on-surface-variant mb-2">This is to certify that</p>
            <p className="text-3xl font-bold text-primary mb-3">[Your Name]</p>
            <p className="text-on-surface-variant mb-2">has successfully completed the course</p>
            <p className="text-xl font-bold text-on-surface mb-6">{courseName}</p>
            <div className="grid grid-cols-3 gap-4 text-center max-w-md mx-auto mb-8">
              <div>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-1">Date</p>
                <p className="font-bold text-on-surface text-sm">{date}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-1">Certificate ID</p>
                <p className="font-bold text-on-surface text-sm">{certId}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-1">Grade</p>
                <p className="font-bold text-amber-400 text-sm">Distinction</p>
              </div>
            </div>
            <button
              onClick={() => alert('Certificate download will be available once the feature is live!')}
              className="gradient-primary px-8 py-3 rounded-xl font-bold text-sm hover:brightness-110 transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined">download</span>
              Download as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
