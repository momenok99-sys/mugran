'use client';

import { useLanguage } from '../context/LanguageContext';
import { EditorialTitle, InnerEditorial } from './InnerEditorial';
import AboutGlass from './AboutGlass';
import UaePresence from './UaePresence';

const copy = {
  en: {
    headline: ['Where creativity', 'meets strategy.'],
    story: [
      'The name MUGRAN draws inspiration from the confluence of the two Niles in Khartoum, where two distinct rivers meet to become one.',
      'This idea defines our philosophy: bringing creative vision, strategic thinking and technology together to create brands and digital experiences with a distinctive presence.',
      'MUGRAN Creative is a licensed creative and digital agency based in Dubai, United Arab Emirates, specializing in brand identity, UI/UX design, website development, creative direction and marketing campaigns.',
      'Led by a creative director with over eight years of experience in design and user experience, we believe that great design goes beyond aesthetics. It begins with purpose and is built to make an impact.',
    ],
    location: ['Based in Dubai.', 'Built for beyond.'],
  },
  ar: {
    headline: ['حيث يلتقي الإبداع', 'بالاستراتيجية.'],
    story: [
      'يأتي اسم «مقرن» من ملتقى النيلين في الخرطوم، حيث يلتقي مساران مختلفان ليشكّلا نهراً واحداً.',
      'ومن هذا المعنى تنطلق فلسفتنا؛ الجمع بين الرؤية الإبداعية والتفكير الاستراتيجي والتقنية، لصناعة علامات تجارية وتجارب رقمية لها حضورها الخاص.',
      'مقرن كريتيتف وكالة إبداعية ورقمية مرخصة في دولة الإمارات العربية المتحدة، تتخذ من دبي مقراً لها، وتقدم حلولاً متكاملة في بناء الهويات البصرية، وتصميم تجربة وواجهة المستخدم، وتطوير المواقع الإلكترونية، والإخراج الإبداعي والحملات التسويقية.',
      'بقيادة إبداعية تستند إلى أكثر من ثماني سنوات من الخبرة في التصميم وتجربة المستخدم، نؤمن بأن التصميم لا يقتصر على جمال المظهر، بل يبدأ بفهم الهدف وينتهي بصناعة الأثر.',
    ],
    location: ['من دبي، إلى آفاق أبعد.'],
  },
};

export default function StudioAbout() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <InnerEditorial variant="about">
      <header className="about-opening">
        <div className="about-horizon" data-inner-drift aria-hidden="true">
          <img src="/images/studio/about-horizon.webp" alt="" fetchPriority="high" width="1440" height="870" />
        </div>
        <div className="folio-shell inner-hero"><EditorialTitle lines={t.headline} /></div>
      </header>
      <div className="folio-shell about-confluence">
        <div className="about-story-copy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <p>{t.story[0]}</p><p>{t.story[1]}</p>
        </div>
        <AboutGlass lang={lang} />
      </div>
      <section className="about-profile" data-about-location aria-labelledby="about-location-title">
        <div className="about-profile-wash" aria-hidden="true" />
        <div className="folio-shell about-presence">
        <div className="about-profile-copy">
          <h2 id="about-location-title">{t.location.map((line, i) => <span key={line}>{line}{i === 0 && t.location.length > 1 && ' '}</span>)}</h2>
          <p>{t.story[2]}</p><p>{t.story[3]}</p>
        </div>
        <UaePresence lang={lang} location />
        </div>
      </section>
    </InnerEditorial>
  );
}
