import gsap from 'gsap';
import { magneticButton, organicMotion, pointerOffset } from './mugranMotion';

const choreography = {
  panels: {
    enter: { yPercent: 27, scale: .94, rotation: -3 },
    exit: { yPercent: 12, rotation: 2 },
    depth: 12,
  },
  asterisk: {
    enter: { xPercent: -21, yPercent: -7, scale: .9, rotation: -4 },
    exit: { xPercent: -7, yPercent: -11, rotation: 5 },
    depth: 17,
  },
  lightning: {
    enter: { xPercent: 24, yPercent: -9, scale: .9, rotation: 5 },
    exit: { xPercent: 8, yPercent: -8, rotation: -5 },
    depth: 11,
  },
  plane: {
    enter: { xPercent: 16, yPercent: 20, scale: .92, rotation: -6 },
    exit: { xPercent: 12, yPercent: -12, rotation: 5 },
    depth: 21,
  },
};

export function animateLiquidGlass(scene, desktop) {
  const entrance = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: scene, start: 'top 84%', once: true },
  });
  entrance.from(scene.querySelectorAll('[data-cta-line]'), {
    yPercent: 106, stagger: .085, duration: .75,
  });

  const exit = gsap.timeline({
    defaults: { ease: 'none', duration: 1 },
    scrollTrigger: { trigger: scene, start: 'top 27%', end: 'clamp(bottom top)', scrub: .9 },
  });

  Object.entries(choreography).forEach(([name, motion], index) => {
    const object = scene.querySelector(`[data-liquid-glass="${name}"]`);
    entrance.from(object.querySelector('[data-glass-enter]'), {
      ...motion.enter, opacity: 0, duration: .85 + .05 * index,
    }, .16 + .07 * index);
    exit.to(object.querySelector('[data-glass-scroll]'), motion.exit, 0);
  });

  const accents = desktop ? ['asterisk', 'lightning'] : ['asterisk'];
  const stops = accents.map((name, index) => organicMotion(
    scene.querySelector(`[data-liquid-glass="${name}"] [data-glass-detail]`), scene,
    { x: index ? -4 : 5, y: index ? 7 : 9, rotation: index ? -1.4 : 1.2, phase: index * .6 },
  ));
  return () => stops.forEach(stop => stop());
}

export function attachGlassPointer(scene) {
  const layers = Object.entries(choreography).map(([name, { depth }], index) => {
    const target = scene.querySelector(`[data-liquid-glass="${name}"] [data-glass-pointer]`);
    const ease = { duration: .55 + .07 * index, ease: 'power3.out' };
    const x = gsap.quickTo(target, 'x', ease);
    const y = gsap.quickTo(target, 'y', ease);
    return (offsetX, offsetY) => {
      x(offsetX * depth);
      y(offsetY * depth * .67);
    };
  });
  const actionArea = scene.querySelector('[data-glass-magnet]');
  const button = actionArea.querySelector('button');
  const plane = gsap.to(scene.querySelector('[data-liquid-glass="plane"] [data-glass-detail]'), {
    x: 15, y: -14, rotation: 4, duration: .58, ease: 'power2.inOut', paused: true,
  });

  function move(event) {
    if (event.pointerType === 'touch') return;
    const { x, y } = pointerOffset(event, scene);
    layers.forEach(update => update(x, y));
  }
  function reset() { layers.forEach(update => update(0, 0)); }
  const releaseMagnet = magneticButton(actionArea, button, { x: 8, y: 5, onMove: () => plane.play(), onLeave: () => plane.reverse() });

  scene.addEventListener('pointermove', move);
  scene.addEventListener('pointerleave', reset);

  return () => {
    scene.removeEventListener('pointermove', move);
    scene.removeEventListener('pointerleave', reset);
    releaseMagnet();
  };
}
