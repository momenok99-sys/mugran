'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiPause, FiPlay, FiX } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import HomeChapters from './HomeChapters';
import { useHomeMotion } from './useHomeMotion';
import './StudioHome.css';

const homeCopy = {
  en: {
    headline: ['Different', 'by design.'],
    intro: 'Strategy, design and technology. Built for ambitious brands.',
    servicesLink: 'Explore our capabilities',
    pauseVideo: 'Pause background video',
    playVideo: 'Play background video',
    film: 'Play studio film',
    closeFilm: 'Close film',
  },
  ar: {
    headline: ['نصمّم', 'الاختلاف.'],
    intro: 'استراتيجية وتصميم وتقنية. نصنعها لعلامات طموحة.',
    servicesLink: 'استكشف قدراتنا',
    pauseVideo: 'أوقف فيديو الخلفية مؤقتًا',
    playVideo: 'شغّل فيديو الخلفية',
    film: 'شاهد فيلم مُقرن',
    closeFilm: 'أغلق الفيلم',
  },
};

function HeroVideo({ copy }) {
  const video = useRef(null);
  const pausedByVisitor = useRef(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;

    const sync = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches || !inView || pausedByVisitor.current) {
        player.pause();
        return;
      }
      if (!player.hasAttribute('src')) player.src = '/videos/herosection.mp4';
      player.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    preference.addEventListener('change', sync);
    sync();

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', sync);
      player.pause();
    };
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (player.paused) {
      pausedByVisitor.current = false;
      player.play().catch(() => {});
    } else {
      pausedByVisitor.current = true;
      player.pause();
    }
  }

  return (
    <>
      <video ref={video} className="studio-cover-video" autoPlay muted loop playsInline
        preload="none" poster="/videos/herosection-poster.webp" aria-hidden="true"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />
      {motionAllowed && (
        <button className="studio-video-control" type="button" onClick={togglePlayback}
          aria-label={playing ? copy.pauseVideo : copy.playVideo}>
          {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
        </button>
      )}
    </>
  );
}

function StudioFilm({ ar, copy }) {
  const dialog = useRef(null);
  const player = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    return () => root.classList.remove('studio-film-open');
  }, []);

  function openFilm() {
    setLoaded(true);
    dialog.current.showModal();
    document.documentElement.classList.add('studio-film-open');
  }

  function stopFilm() {
    player.current?.pause();
    setLoaded(false);
    document.documentElement.classList.remove('studio-film-open');
  }

  return (
    <>
      <button type="button" className="studio-film-trigger" onClick={openFilm} aria-haspopup="dialog">
        <span className="studio-play"><FiPlay aria-hidden="true" /></span>
        {copy.film}
      </button>
      <dialog ref={dialog} className="studio-film-dialog" aria-label={copy.film} onClose={stopFilm}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="studio-film-content">
          <button type="button" autoFocus className="studio-film-close" onClick={() => dialog.current.close()}>
            {copy.closeFilm}<FiX aria-hidden="true" />
          </button>
          {loaded && <video ref={player} controls autoPlay playsInline aria-label={copy.film}
            src={ar ? '/draft 2 done.mp4' : '/eng 3 .mp4'} />}
        </div>
      </dialog>
    </>
  );
}

export default function StudioHome() {
  const { lang } = useLanguage();
  const copy = homeCopy[lang];
  const page = useRef(null);
  useHomeMotion(page, lang);
  return (
    <div className="studio-home" ref={page}>
      <section className="studio-cover" aria-labelledby="studio-intro">
        <div className="studio-cover-grid studio-bound">
          <h1 id="studio-intro">
            <span><span>{copy.headline[0]}</span></span>{' '}
            <span><span>{copy.headline[1]}</span></span>
          </h1>
          <div className="studio-cover-copy">
            <p>{copy.intro}</p>
            <Link className="studio-action" href="#capabilities">{copy.servicesLink}<FiArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <HeroVideo copy={copy} />
      </section>

      <HomeChapters lang={lang} studioFilm={<StudioFilm ar={lang === 'ar'} copy={copy} />} />
    </div>
  );
}

