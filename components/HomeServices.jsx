'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FiArrowUpRight } from 'react-icons/fi';
import { GlassImage } from './LiquidGlass';
import './HomeServices.css';

const services = [
  {
    slug: 'brand',
    glass: 'asterisk',
    en: ['BRAND', 'What you are.', 'Positioning, identity and a clear visual system.', ['Strategy', 'Identity', 'Systems']],
    ar: ['العلامة', 'ما أنت عليه.', 'تموضع، هوية، ونظام بصري واضح.', ['استراتيجية', 'هوية', 'أنظمة']],
  },
  {
    slug: 'web',
    glass: 'panels',
    en: ['WEB', 'How you show up digitally.', 'Websites and experiences that clarify value instantly.', ['UX/UI', 'Websites', 'Digital Experiences']],
    ar: ['الويب', 'كيف تظهر رقمياً.', 'مواقع وتجارب تجعل القيمة مفهومة فوراً.', ['UX/UI', 'مواقع', 'تجارب رقمية']],
  },
  {
    slug: 'creative',
    glass: 'megaphone',
    en: ['CREATIVE', 'How you speak to the market.', 'The idea, art direction and launch assets that land.', ['Campaigns', 'Art Direction', 'Launch']],
    ar: ['التواصل', 'كيف تتحدث إلى السوق.', 'فكرة، توجيه فني، وأصول إطلاق مؤثرة.', ['حملات', 'توجيه فني', 'إطلاق']],
  },
];

export default function HomeServices({ lang }) {
  const index = useRef(null);
  const cursor = useRef(null);

  useEffect(() => {
    const list = index.current;
    const dot = cursor.current;
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const moveX = gsap.quickTo(dot, 'x', { duration: .42, ease: 'power3.out' });
      const moveY = gsap.quickTo(dot, 'y', { duration: .42, ease: 'power3.out' });

      function move(event) {
        if (event.pointerType === 'touch' || !event.target.closest('.home-service-row')) return;
        const bounds = list.getBoundingClientRect();
        const x = event.clientX - bounds.left - dot.offsetWidth / 2;
        const y = event.clientY - bounds.top - dot.offsetHeight / 2;
        if (list.dataset.pointer !== 'active') {
          gsap.set(dot, { x, y });
          list.dataset.pointer = 'active';
          return;
        }
        moveX(x);
        moveY(y);
      }
      function reset() { delete list.dataset.pointer; }

      list.addEventListener('pointermove', move);
      list.addEventListener('pointerleave', reset);
      return () => {
        list.removeEventListener('pointermove', move);
        list.removeEventListener('pointerleave', reset);
        reset();
        dot.style.removeProperty('transform');
      };
    }, list);
    return () => media.revert();
  }, []);

  return (
    <section className="home-services" id="capabilities" aria-labelledby="build-title">
      <div className="studio-bound">
        <h2 id="build-title">
          <span className="home-type-mask"><span data-home-line>{lang === 'ar' ? 'ما نبنيه' : 'What we build'}</span></span>
        </h2>
        <div className="home-service-index" ref={index} data-home-service-index>
          {services.map(({ slug, glass, [lang]: [label, subtitle, description, tags] }, i) => (
            <Link className="home-service-row" key={slug} href={'/' + lang + '/services/' + slug}>
              <span className="home-service-number" aria-hidden="true">0{i + 1}</span>
              <h3 className="home-service-title"><span className="home-type-mask"><span data-home-service-name>{label}</span></span></h3>
              <span className="home-service-copy"><span>{subtitle}</span><small>{description}</small></span>
              <span className="home-service-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</span>
              <GlassImage className={'home-service-graphic home-service-graphic-' + glass} object={glass} />
              <FiArrowUpRight className="home-service-arrow" aria-hidden="true" />
            </Link>
          ))}
          <div className="home-service-explore" ref={cursor} aria-hidden="true">
            {lang === 'ar' ? 'استكشف' : 'Explore'} <FiArrowUpRight />
          </div>
        </div>
      </div>
    </section>
  );
}
