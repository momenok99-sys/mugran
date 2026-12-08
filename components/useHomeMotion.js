'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { animateLiquidGlass, attachGlassPointer } from './liquidGlassMotion';
import { animateUaePresence, interactiveDots } from './uaePresenceMotion';
import { textReveal, watchScrollGeometry } from './mugranMotion';

export function useHomeMotion(root, locale) {
  useEffect(() => {
    const page = root.current;
    if (!page) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    const map = page.querySelector('[data-uae-map]');
    const glass = page.querySelector('[data-glass-scene]');
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1000px) and (min-height: 680px)',
    }, ({ conditions }) => {
      if (!conditions.motion) return;

      page.querySelectorAll('.home-chapters h2:has([data-home-line])').forEach(heading => {
        textReveal(heading.querySelectorAll('[data-home-line]'), {
          yPercent: 102, duration: .78, stagger: .1, ease: 'power4.out',
          scrollTrigger: { trigger: heading, start: 'top 91%', once: true },
        });
      });

      const services = page.querySelector('[data-home-service-index]');
      textReveal(services.querySelectorAll('[data-home-service-name]'), {
        yPercent: 102, duration: .75, stagger: .1, ease: 'power4.out',
        scrollTrigger: { trigger: services, start: 'top 88%', once: true },
      });

      animateUaePresence(map);

      const stats = page.querySelector('[data-home-stats]');
      const reels = [...stats.querySelectorAll('[data-home-digit]')]
        .filter(digit => parseFloat(digit.style.getPropertyValue('--digit-offset')) !== 0);
      gsap.fromTo(reels, { y: 0, yPercent: 0 }, {
        y: 0, yPercent: (_, reel) => parseFloat(reel.style.getPropertyValue('--digit-offset')),
        duration: 1.05, stagger: .11, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: stats, start: 'top 87%', once: true },
      });

      const impression = page.querySelector('.home-impression');
      gsap.from(impression.querySelectorAll('[data-impression-image]'), {
        clipPath: 'inset(0 0 32% 0)', y: 12, duration: .82, stagger: .12, ease: 'power3.out',
        scrollTrigger: { trigger: impression, start: 'top 90%', once: true },
      });

      if (conditions.desktop) {
        gsap.fromTo(impression.querySelector('[data-home-parallax]'), { yPercent: -2.4 }, {
          yPercent: 2.4, ease: 'none',
          scrollTrigger: {
            trigger: impression,
            start: 'top bottom',
            end: 'bottom top',
            scrub: .55,
            invalidateOnRefresh: true,
          },
        });
      }

      const stopGlassMotion = animateLiquidGlass(glass, conditions.desktop);
      const stopRefresh = watchScrollGeometry(page);
      return () => {
        stopGlassMotion();
        stopRefresh();
      };
    }, page);

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', (_, contextSafe) => {
      const detachGlassPointer = attachGlassPointer(glass);
      const detachMapPointer = interactiveDots(map, contextSafe);
      return () => {
        detachGlassPointer();
        detachMapPointer();
      };
    }, page);

    return () => media.revert();
  }, [root, locale]);
}
