import gsap from 'gsap';

export function animateUaePresence(map, location) {
  const reveal = gsap.timeline({ scrollTrigger: { trigger: location ?? map, start: location ? 'top 82%' : 'top 93%', once: true } });
  if (location) {
    reveal.fromTo(location.querySelector('.about-profile-wash'), { opacity: 0 }, { opacity: 1, duration: .95, ease: 'power2.out' });
  }
  reveal.from(map.querySelectorAll('[data-uae-dot]'), {
    opacity: 0, duration: location ? .56 : .32, ease: 'power1.out',
    stagger: (_, dot) => dot.cx.baseVal.value / (location ? 420 : 550),
    ...(location && { attr: { r: .5 } }),
  }, location ? .17 : 0)
    .from(map.querySelector('[data-dubai-marker]'), { opacity: 0, duration: .35 }, location ? .87 : .4);

  gsap.fromTo(map.querySelector('[data-dubai-pulse]'), {
    opacity: .32, scale: .75, transformOrigin: '50% 50%',
  }, {
    opacity: 0, scale: 2.1, duration: 1.65, ease: 'power1.out', repeat: -1, repeatDelay: .65, paused: true,
    scrollTrigger: { trigger: map, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
  });
}

export function interactiveDots(map, contextSafe) {
  const dots = [...map.querySelectorAll('[data-uae-dot]')].map(element => ({
    x: element.cx.baseVal.value, y: element.cy.baseVal.value, element,
  }));
  const setters = new Map();
  let displaced = new Set();
  const radius = 44;

  function reset() {
    displaced.forEach(dot => setters.get(dot)(0, 0));
    displaced.clear();
  }

  const move = contextSafe(event => {
    if (event.pointerType === 'touch') return;
    const matrix = map.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const nearby = new Set();
    dots.forEach(dot => {
      const dx = dot.x - point.x;
      const dy = dot.y - point.y;
      const distance = Math.hypot(dx, dy);
      if (distance >= radius) return;

      if (!setters.has(dot)) {
        const ease = { duration: .32, ease: 'power2.out' };
        const x = gsap.quickTo(dot.element, 'x', ease);
        const y = gsap.quickTo(dot.element, 'y', ease);
        setters.set(dot, (offsetX, offsetY) => { x(offsetX); y(offsetY); });
      }
      const strength = (1 - distance / radius) * .47;
      setters.get(dot)(dx * strength, dy * strength);
      nearby.add(dot);
      displaced.delete(dot);
    });
    reset();
    displaced = nearby;
  });

  map.addEventListener('pointermove', move);
  map.addEventListener('pointerleave', reset);
  return () => {
    map.removeEventListener('pointermove', move);
    map.removeEventListener('pointerleave', reset);
    setters.forEach((_, dot) => dot.element.removeAttribute('transform'));
  };
}
