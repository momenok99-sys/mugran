'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Arrow, TextLink } from './EditorialPage';
import { animateUaePresence, interactiveDots } from './uaePresenceMotion';
import { cinematicReveal, imageAssembly, magneticButton, organicMotion, pageTransition, perspectiveHover, scrollParallax, textReveal, watchScrollGeometry } from './mugranMotion';
import { flipAssembly } from './editorialFlip';
import './InnerEditorial.css';

export function InnerEditorial({ variant, children }) {
  const root = useRef(null);
  const { lang } = useLanguage();

  useEffect(() => {
    const page = root.current;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const map = page.querySelector('[data-uae-map]');

    media.add('(prefers-reduced-motion: no-preference)', () => {
      pageTransition(page);
      const lines = page.querySelectorAll('[data-inner-line]');
      if (lines.length && page.getBoundingClientRect().top < innerHeight) {
        textReveal(lines);
      }
      page.querySelectorAll('[data-inner-reveal]').forEach(cinematicReveal);
      page.querySelectorAll('[data-image-assembly]').forEach(group => imageAssembly(group, {
        travel: matchMedia('(min-width: 961px) and (pointer: fine)').matches ? Number(group.dataset.imageAssembly) : 0,
      }));
      if (map) animateUaePresence(map, page.querySelector('[data-about-location]'));
      return watchScrollGeometry(page);
    }, page);

    media.add('(min-width: 961px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', (_, contextSafe) => {
      page.querySelectorAll('[data-inner-drift]').forEach(plate => {
        scrollParallax(plate.querySelector('img'), plate, Number(plate.dataset.innerDrift));
      });
      page.querySelectorAll('[data-flip-assembly]').forEach(scene => flipAssembly(scene, contextSafe));
      const organic = [...page.querySelectorAll('[data-organic-layer]')].map((target, index) => organicMotion(target, target.closest('figure'), { phase: index * .43, rotation: index % 2 ? -.9 : .7 }));
      const reference = page.querySelector('.campaign-reference .inner-plate');
      if (reference) {
        gsap.to(reference.querySelector('img'), { scale: .94, ease: 'none', scrollTrigger: {
          trigger: reference, start: 'center 63%', end: 'bottom top', scrub: .7,
        } });
      }
      const stages = [...page.querySelectorAll('[data-inner-step]')];
      const plates = [...page.querySelectorAll('[data-step-plate]')];
      if (stages.length) {
        const timeline = gsap.timeline({ scrollTrigger: {
          trigger: stages[0], endTrigger: stages.at(-1), start: 'center center', end: 'center center', scrub: .7,
        } });
        plates.slice(1).forEach((plate, i) => {
          timeline.fromTo(plate, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none', duration: .7 }, i + .15);
        });
      }
      return () => organic.forEach(dispose => dispose());
    }, page);

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', (_, contextSafe) => {
      const handlers = [...page.querySelectorAll('[data-perspective-layer]')].map(layer => perspectiveHover(layer.closest('figure'), layer));
      page.querySelectorAll('[data-inner-magnet]').forEach(area => handlers.push(magneticButton(area, area.querySelector('button'))));
      if (map) handlers.push(interactiveDots(map, contextSafe));
      return () => handlers.forEach(dispose => dispose());
    }, page);
    return () => media.revert();
  }, [lang]);

  return <div className={'folio-page inner-page inner-' + variant} ref={root}>{children}</div>;
}

export function EditorialTitle({ lines }) {
  return (
    <h1 className="inner-display">
      {lines.map((line, index) => <span className="inner-title-mask" key={line}><span data-inner-line>{line}</span>{index < lines.length - 1 && ' '}</span>)}
    </h1>
  );
}

export function EditorialImage({ src, alt, className = '', priority = false, drift = 0, reveal, assembly = false, organic = false, perspective = false, flip = false }) {
  const image = <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />;
  const cinematic = Boolean(reveal || assembly);
  const media = cinematic || organic ? <div className="inner-plate-layer" data-cinema-image={cinematic || undefined}>
    {organic ? <div className="inner-plate-layer" data-organic-layer>{image}</div> : image}
  </div> : image;
  return (
    <figure className={'inner-plate ' + className} data-inner-reveal={!assembly && (reveal || (!priority && 'bottom')) || undefined}
      data-inner-drift={drift === true ? 3 : drift || undefined} data-assembly-item={assembly || undefined}>
      {perspective || flip ? <div className="inner-plate-layer" data-perspective-layer={perspective || undefined} data-flip-piece={flip || undefined}>{media}</div> : media}
    </figure>
  );
}

export function EditorialCta({ linkToApproach = false }) {
  const { lang, isRTL, openProjectModal } = useLanguage();
  return (
    <section className="folio-shell inner-cta">
      <h2>{isRTL ? 'ماذا يمكن أن نصنع معاً؟' : 'What could we make together?'}</h2>
      <div className="inner-cta-actions">
        <span data-inner-magnet><button type="button" className="folio-button" onClick={() => openProjectModal()}>{isRTL ? 'ابدأ مشروعك' : 'Start a project'}<Arrow /></button></span>
        {linkToApproach && <TextLink href={`/${lang}/approach`}>{isRTL ? 'كيف نعمل' : 'Our approach'}</TextLink>}
      </div>
    </section>
  );
}

export const creativePhoto = number => `/images/creative/creative-${String(number).padStart(2, '0')}.webp`;
