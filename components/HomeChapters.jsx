'use client';

import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import HomeServices from './HomeServices';
import CreativeImageLoop from './CreativeImageLoop';
import BeyondOrdinary from './BeyondOrdinary';
import UaePresence from './UaePresence';
import './HomeChapters.css';

const chapters = {
  en: {
    who: 'Who we are',
    headline: ['Independent thinking.', 'Integrated creativity.'],
    about: 'MUGRAN is an independent creative and digital agency based in Dubai, bringing strategy, design and technology together to build distinctive brands and meaningful digital experiences.',
    aboutLink: 'About the agency',
    numbers: 'By the numbers',
    stats: [
      ['8+', 'Years of experience', 'Founder-led expertise in design and UX/UI.'],
      ['03', 'Core disciplines', 'Brand, web and creative.'],
      ['02', 'Languages', 'Arabic and English digital experiences.'],
      ['01', 'Creative partner', 'From strategy to execution.'],
    ],
    impression: 'A great product deserves a better first impression.',
    impressionCopy: [
      'You’ve put time into your business. But a weak landing page or inconsistent campaign visuals can make even a great offer easy to overlook.',
      'You don’t always need a bigger marketing budget. Sometimes, you need a better place to send your customers — or better creative to bring them there.',
    ],
  },
  ar: {
    who: 'من نحن',
    headline: ['تفكير مستقل.', 'إبداع متكامل.'],
    about: 'مُقرن وكالة إبداعية ورقمية مستقلة مقرّها دبي. نجمع الاستراتيجية والتصميم والتقنية لبناء علامات متميّزة وتجارب رقمية تخدم الناس.',
    aboutLink: 'عن الوكالة',
    numbers: 'مُقرن بالأرقام',
    stats: [
      ['8+', 'سنوات من الخبرة', 'خبرة المؤسّس في التصميم وتجربة المستخدم وواجهاته.'],
      ['03', 'تخصّصات أساسية', 'الهوية، والويب، والإبداع.'],
      ['02', 'لغتان', 'تجارب رقمية بالعربية والإنجليزية.'],
      ['01', 'شريك إبداعي', 'من الاستراتيجية إلى التنفيذ.'],
    ],
    impression: 'المنتج الرائع يستحق انطباعًا أوّل أفضل.',
    impressionCopy: [
      'لقد استثمرت وقتك في مشروعك. لكن صفحة هبوط ضعيفة أو صور حملة غير متّسقة قد تجعل حتى العرض الممتاز يمرّ من دون انتباه.',
      'لا تحتاج دائمًا إلى ميزانية تسويق أكبر. أحيانًا تحتاج إلى صفحة أفضل توجّه إليها عملاءك، أو إلى مواد إبداعية تقودهم إليها.',
    ],
  },
};

function ActionLink({ href, children }) {
  return <Link className="home-chapter-link" href={href}>{children}<FiArrowUpRight aria-hidden="true" /></Link>;
}

function MaskedLines({ lines, id }) {
  return <h2 id={id}>{lines.map((line, index) => (
    <span className="home-type-mask" key={line}>
      <span data-home-line>{line}</span>{index < lines.length - 1 && ' '}
    </span>
  ))}</h2>;
}

function AgencyNumbers({ text }) {
  return (
    <section className="agency-numbers studio-bound" id="by-the-numbers" aria-labelledby="numbers-title">
      <MaskedLines lines={[text.numbers]} id="numbers-title" />
      <dl className="agency-stats" data-home-stats>
        {text.stats.map(([number, title, description]) => (
          <div className="agency-stat" key={title}>
            <dt>{title}</dt>
            <dd className="agency-stat-value">
              <span className="home-sr-only">{number}</span>
              <span className="agency-stat-digits" aria-hidden="true" dir="ltr">
                {Array.from(number, (character, index) => {
                  const digit = Number(character);
                  if (!Number.isInteger(digit)) return <span key={index}>{character}</span>;
                  const steps = Array.from({ length: digit + 1 }, (_, step) => step);
                  return (
                    <span className="agency-digit" key={index}>
                      <span data-home-digit style={{ '--digit-offset': -100 * digit / steps.length + '%' }}>
                        {steps.map(step => <span key={step}>{step}</span>)}
                      </span>
                    </span>
                  );
                })}
              </span>
            </dd>
            <dd className="agency-stat-description">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FirstImpression({ text }) {
  const asset = '/images/launch/';
  return (
    <section className="home-impression" id="first-impression" aria-labelledby="impression-title">
      <div className="home-impression-background" aria-hidden="true">
        <img src={asset + 'six-frame-blue-glow-animation1.png'} alt="" loading="lazy"
          decoding="async" data-home-parallax />
      </div>
      <div className="home-impression-products" aria-hidden="true">
        {['4', '7', '6'].map((image, i) => (
          <div className={'home-impression-product home-impression-product-' + (i + 1)} key={image}>
            <img src={asset + image + '.png'} alt="" loading="lazy" decoding="async" data-impression-image />
          </div>
        ))}
      </div>
      <div className="home-impression-inner studio-bound">
        <MaskedLines lines={[text.impression]} id="impression-title" />
        <div className="home-impression-copy">
          {text.impressionCopy.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}

export default function HomeChapters({ lang, studioFilm }) {
  const text = chapters[lang];
  const { openProjectModal } = useLanguage();

  return (
    <div className="home-chapters">
      <HomeServices lang={lang} />

      <section className="agency-intro studio-bound" id="who-we-are" aria-labelledby="agency-title">
        <p className="agency-intro-label">{text.who}</p>
        <MaskedLines lines={text.headline} id="agency-title" />
        <div className="agency-intro-copy">
          <p>{text.about}</p>
          <div className="agency-intro-actions">
            <ActionLink href={'/' + lang + '/about'}>{text.aboutLink}</ActionLink>
            {studioFilm}
          </div>
          <UaePresence lang={lang} />
        </div>
      </section>

      <CreativeImageLoop lang={lang} />
      <AgencyNumbers text={text} />
      <FirstImpression text={text} />

      <BeyondOrdinary lang={lang} onStart={openProjectModal} />
    </div>
  );
}
