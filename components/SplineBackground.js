'use client';

import { useEffect, useRef, useState } from 'react';

export default function SplineBackground() {
  const [loaded, setLoaded] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Dynamically load the spline-viewer web component
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js';
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (wrapperRef.current) {
        const fadeStart = 50;
        const fadeEnd = 400;
        const scrollY = window.scrollY;
        
        if (scrollY <= fadeStart) {
          wrapperRef.current.style.opacity = 1;
        } else if (scrollY >= fadeEnd) {
          wrapperRef.current.style.opacity = 0;
        } else {
          wrapperRef.current.style.opacity = 1 - ((scrollY - fadeStart) / (fadeEnd - fadeStart));
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={wrapperRef} className="spline-wrapper">
      <div className="spline-overlay" />
      {loaded ? (
        <div
          className="w-full h-full"
          dangerouslySetInnerHTML={{
            __html: `<spline-viewer url="https://prod.spline.design/9KoUFqrV1jbf5EiK/scene.splinecode" loading-anim-type="none" events-target="global" style="width:100%;height:100%;display:block;"></spline-viewer>`
          }}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-transparent" />
      )}
      <div className="spline-bottom-fade" />
    </div>
  );
}
