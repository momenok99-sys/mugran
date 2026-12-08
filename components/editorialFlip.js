import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Flip } from 'gsap/dist/Flip';

export function flipAssembly(scene, contextSafe) {
  gsap.registerPlugin(Flip);
  const pieces = [...scene.querySelectorAll('[data-flip-piece]')];
  let animation;
  let width = scene.clientWidth;

  const render = contextSafe(({ progress }) => {
    if (width !== scene.clientWidth) {
      animation?.revert();
      animation = null;
      width = scene.clientWidth;
    }
    if (!animation && progress < 1) {
      scene.dataset.flipLayout = 'open';
      const start = Flip.getState(pieces);
      delete scene.dataset.flipLayout;
      animation = Flip.from(start, { paused: true, scale: true, duration: 1, stagger: .065, ease: 'none' });
    }
    animation?.progress(progress);
  });

  ScrollTrigger.create({ trigger: scene, start: 'top 90%', end: 'center 57%', onUpdate: render, onRefresh: render });
}
