'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FiPause, FiPlay } from 'react-icons/fi';
import { creativeImages } from './creativeImages';
import { infiniteMarquee } from './mugranMotion';
import './CreativeImageLoop.css';

const copy = {
  en: ['Creative imagery', 'Pause image loop', 'Play image loop'],
  ar: ['مشاهد من أعمالنا الإبداعية', 'أوقف حركة الصور مؤقتًا', 'شغّل حركة الصور'],
};

function ImageStrip({ duplicate = false, group }) {
  return (
    <div className="creative-loop-strip" ref={group} aria-hidden={duplicate || undefined}>
      {creativeImages.map(([number, width, height]) => (
        <img key={number} src={'/images/creative/creative-' + String(number).padStart(2, '0') + '.webp'}
          alt="" width={width} height={height} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

export default function CreativeImageLoop({ lang }) {
  const viewport = useRef(null);
  const track = useRef(null);
  const group = useRef(null);
  const pauseRequested = useRef(false);
  const syncPlayback = useRef(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const [label, pauseLabel, playLabel] = copy[lang];

  useEffect(() => {
    const view = viewport.current;
    const mover = track.current;
    const strip = group.current;
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      view.dataset.animated = 'true';
      view.scrollLeft = 0;
      setCanAnimate(true);
      const { sync, dispose } = infiniteMarquee(mover, strip, view, () => !pauseRequested.current);
      syncPlayback.current = sync;

      return () => {
        dispose();
        syncPlayback.current = null;
        delete view.dataset.animated;
        setCanAnimate(false);
      };
    }, view);

    return () => media.revert();
  }, []);

  function togglePlayback() {
    pauseRequested.current = !pauseRequested.current;
    setPaused(pauseRequested.current);
    syncPlayback.current?.();
  }

  return (
    <div className="creative-loop">
      <div ref={viewport} className="creative-loop-viewport" role="region" aria-label={label}
        tabIndex={canAnimate ? undefined : 0} dir="ltr">
        <div ref={track} className="creative-loop-track">
          <ImageStrip group={group} />
          <ImageStrip duplicate />
        </div>
      </div>
      {canAnimate && (
        <div className="creative-loop-controls studio-bound">
          <button type="button" onClick={togglePlayback}>
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
            {paused ? playLabel : pauseLabel}
          </button>
        </div>
      )}
    </div>
  );
}
