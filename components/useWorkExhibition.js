import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { fullscreenMediaTransition, magneticButton } from './mugranMotion';

export function useWorkExhibition(root, onProjectChange) {
  useEffect(() => {
    const page = root.current;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(min-width: 1024px) and (min-height: 640px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      page.dataset.workMotion = '';
      const hero = page.querySelector('.work-hero');
      const heroFrame = hero.querySelector('.work-hero-frame');
      const heroCopy = hero.querySelector('.work-hero-copy');
      const gallery = page.querySelector('.work-exhibition');
      const chapters = [...gallery.querySelectorAll('[data-work-chapter]')];
      const images = [...gallery.querySelectorAll('[data-work-scene]')];

      fullscreenMediaTransition(hero, heroFrame, heroCopy);

      // A new image wipes over the previous one and keeps its own crop and palette.
      images.slice(1).forEach((image, i) => {
        const chapter = chapters[i + 1];
        const picture = image.querySelector('img');
        gsap.timeline({ scrollTrigger: { trigger: chapter, start: 'top 86%', end: 'top 39%', scrub: .65 } })
          .fromTo(image, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none' }, 0)
          .fromTo(picture, { scale: 1.12, yPercent: 3 }, { scale: 1, yPercent: 0, ease: 'none' }, 0);
      });

      let active = -1;
      function updateProject() {
        const readLine = innerHeight * .59;
        const index = Math.max(0, chapters.findLastIndex(chapter => chapter.getBoundingClientRect().top <= readLine));
        if (index === active) return;
        active = index;
        onProjectChange(index);
      }

      ScrollTrigger.create({
        trigger: gallery, start: 'top bottom', end: 'bottom top',
        onUpdate: updateProject, onRefresh: updateProject,
      });
      window.addEventListener('hashchange', updateProject);
      updateProject();
      const deepLink = [gallery, ...chapters].find(section => `#${section.id}` === window.location.hash);
      const alignDeepLink = deepLink && requestAnimationFrame(() => {
        deepLink.scrollIntoView({ behavior: 'instant' });
        ScrollTrigger.update();
      });

      return () => {
        window.removeEventListener('hashchange', updateProject);
        if (alignDeepLink) cancelAnimationFrame(alignDeepLink);
        delete page.dataset.workMotion;
        onProjectChange(0);
      };
    }, page);

    media.add('(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const caption = page.querySelector('.work-stage-caption');
      const arrow = caption.querySelector('.folio-arrow');
      return magneticButton(caption, arrow, { x: 6, duration: .28 });
    }, page);

    return () => media.revert();
  }, [root, onProjectChange]);
}
