'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { Arrow } from './EditorialPage';
import { servicesCopy } from './servicesData';
import { InnerEditorial, EditorialTitle, EditorialImage, EditorialCta, creativePhoto } from './InnerEditorial';

const servicePreviews = {
  brand: '/images/studio/identity-system.jpg',
  web: '/images/studio/digital-editorial.jpg',
  creative: creativePhoto(12),
};

export default function ServicesExperience() {
  const { lang, isRTL } = useLanguage();
  const services = servicesCopy[lang];
  return (
    <InnerEditorial variant="services">
      <header className="folio-shell inner-hero services-opening">
        <EditorialTitle lines={isRTL ? ['ثلاثة تخصّصات.', 'استوديو واحد.'] : ['Three disciplines.', 'One studio.']} />
        <p>{isRTL ? 'من هوية العلامة وموقعها إلى مفهوم الحملة وصورها.' : 'From a brand’s identity and website to the idea and imagery behind its campaign.'}</p>
      </header>
      <div className="inner-index folio-shell">
        {services.map(({ key, name, body }) => (
          <article id={key} key={key}>
            <Link href={`/${lang}/services/${key}`}>
              <div><h2>{name}</h2><p>{body}</p></div>
              <EditorialImage src={servicePreviews[key]} alt="" />
              <Arrow />
            </Link>
          </article>
        ))}
      </div>
      <EditorialCta />
    </InnerEditorial>
  );
}
