'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutGlass({ lang }) {
  const stage = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = stage.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    let controller;
    let release;

    function stop() {
      observer?.disconnect();
      controller?.abort();
      release?.();
      release = undefined;
    }

    function start() {
      stop();
      setReady(false);
      if (motion.matches) return;
      observer = new IntersectionObserver(async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        controller = new AbortController();
        const { signal } = controller;
        try {
          const { mountAboutGlass } = await import('./aboutGlassRenderer');
          if (signal.aborted) return;
          const dispose = await mountAboutGlass(host, signal, () => {
            stop();
            setReady(false);
          });
          if (signal.aborted) { dispose?.(); return; }
          release = dispose;
          setReady(Boolean(dispose));
        } catch {
          if (!signal.aborted) setReady(false);
        }
      }, { rootMargin: '180px 0px' });
      observer.observe(host);
    }

    motion.addEventListener('change', start);
    start();
    return () => { motion.removeEventListener('change', start); stop(); };
  }, []);

  return (
    <figure ref={stage} className="about-glass" data-rendered={ready} role="img"
      aria-label={lang === 'ar' ? 'شعار مقرن من الزجاج الأزرق' : 'MUGRAN logo in cobalt glass'}>
      <img className="about-glass-fallback" src="/images/studio/about-glass-fallback.webp" alt="" width="574" height="499" loading="lazy" />
    </figure>
  );
}
