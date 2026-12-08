'use client';

import { useEffect, useRef } from 'react';

export default function ViewportFilm({ src, poster, label, aspect = '16 / 9', autoplay = false, cover = false }) {
  const video = useRef(null);

  useEffect(() => {
    const node = video.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let userPaused = false;
    let disposed = false;
    if (autoplay) node.muted = true;

    function sync() {
      if (disposed) return;
      if (!inView || document.hidden) { node.pause(); return; }
      if (autoplay && node.muted && !preference.matches && !userPaused && !node.ended) {
        node.play().catch(() => {});
      }
    }
    function onPause() {
      if (inView && !document.hidden && !node.ended) userPaused = true;
    }
    function onPlay() { userPaused = false; }
    function preferenceChanged() {
      if (autoplay && preference.matches && node.muted) node.pause();
      else sync();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .3;
      sync();
    }, { threshold: .3 });
    visibility.observe(node);
    node.addEventListener('pause', onPause);
    node.addEventListener('play', onPlay);
    document.addEventListener('visibilitychange', sync);
    preference.addEventListener('change', preferenceChanged);
    return () => {
      disposed = true;
      visibility.disconnect();
      document.removeEventListener('visibilitychange', sync);
      preference.removeEventListener('change', preferenceChanged);
      node.removeEventListener('pause', onPause);
      node.removeEventListener('play', onPlay);
      node.pause();
    };
  }, [src, autoplay]);

  return <video ref={video} src={src} poster={poster} controls={!cover} loop={cover} playsInline muted={autoplay} preload="none"
    aria-label={label} className={cover ? 'work-hero-video' : 'project-film-media'} style={{ '--film-aspect': aspect }} />;
}
