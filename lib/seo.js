import { businessIdentity } from './businessIdentity';
import { findWorkProject, workProjects } from './workProjects';

export const siteUrl = businessIdentity.website;

export const pagePaths = ['/', '/work', '/about', '/approach', '/services', '/services/brand', '/services/web', '/services/creative', '/contact', ...workProjects.map(project => `/work/${project.slug}`)];

const pages = {
  '/': {
    en: ['Mugran Creative | Branding & Digital Experiences Dubai', 'Mugran Creative is a Dubai-based independent creative agency building distinctive brands, websites, digital experiences and creative communication.'],
    ar: ['مُقرن الإبداعية | تصميم الهويات والتجارب الرقمية في دبي', 'مُقرن وكالة إبداعية مستقلة في دبي تبني العلامات التجارية وتصمم التجارب الرقمية والتواصل الإبداعي للشركات الطموحة.'],
  },
  '/about': {
    en: ['About MUGRAN | Creative & Digital Agency in Dubai, UAE', 'Discover MUGRAN Creative, a licensed Dubai-based agency specializing in brand identity, UI/UX design, web development and creative campaigns.'],
    ar: ['عن مقرن كريتيتف | وكالة إبداعية ورقمية في دبي، الإمارات', 'تعرف على مقرن كريتيتف، وكالة إبداعية ورقمية مرخصة في الإمارات، متخصصة في الهوية البصرية وتصميم تجربة المستخدم وتطوير المواقع والحملات الإبداعية.'],
  },
  '/approach': {
    en: ['Our Approach | Strategy Before Design | Mugran Creative', 'See how Mugran starts with the business challenge, defines what matters and builds connected brand and digital experiences.'],
    ar: ['منهجنا | نفهم قبل أن نصنع | مُقرن', 'تعرّف على منهج مُقرن الذي يبدأ بفهم تحديات العمل وتحديد ما يهم قبل بناء العلامة والتجربة الرقمية.'],
  },
  '/work': {
    en: ['Creative Campaigns & Selected Projects | MUGRAN Dubai', 'Explore MUGRAN’s independent fragrance, fine jewellery and fashion campaign studies, from original references to art direction and production.'],
    ar: ['حملات إبداعية ومشاريع مختارة | مقرن دبي', 'استكشف دراسات مقرن الإبداعية المستقلة في العطور والمجوهرات والأزياء، من المراجع الأصلية إلى الإخراج الفني والإنتاج.'],
  },
  '/services': {
    en: ['Creative Services | Brand, Web & Campaigns | Mugran', 'Explore Mugran Creative’s brand strategy, identity, website, digital experience and creative campaign services in Dubai.'],
    ar: ['خدمات مُقرن | العلامة والويب والحملات الإبداعية', 'استكشف خدمات مُقرن في استراتيجية العلامة والهوية وتصميم المواقع والتجارب الرقمية والحملات الإبداعية في دبي.'],
  },
  '/services/brand': {
    en: ['Brand Strategy & Identity | Mugran Creative Dubai', 'Mugran builds brand positioning, visual identities, brand systems and guidelines for businesses ready for change.'],
    ar: ['استراتيجية العلامة والهوية البصرية | مُقرن دبي', 'تبني مُقرن تموضع العلامة والهوية البصرية وأنظمتها وإرشاداتها للشركات التي تستعد للتغيير.'],
  },
  '/services/web': {
    en: ['Web Design, Development & UI/UX Agency in Dubai | MUGRAN', 'MUGRAN designs and develops websites, mobile apps, e-commerce experiences and digital products in Dubai, with UI/UX grounded in business goals.'],
    ar: ['تصميم المواقع وتطويرها وتجربة المستخدم في دبي | مقرن', 'تصمّم مقرن وتطوّر المواقع وتطبيقات الجوال وتجارب التجارة الإلكترونية والمنتجات الرقمية في دبي، انطلاقاً من أهداف العمل.'],
  },
  '/services/creative': {
    en: ['Creative Direction & Campaigns | Mugran Dubai', 'Mugran develops campaign concepts, art direction, launch assets and creative communication rooted in a coherent brand.'],
    ar: ['التوجيه الإبداعي والحملات | مُقرن دبي', 'تطور مُقرن أفكار الحملات والتوجيه الفني وأصول الإطلاق والتواصل الإبداعي المنسجم مع العلامة.'],
  },
  '/contact': {
    en: ['Contact Mugran Creative | Start a Project in Dubai', 'Tell Mugran Creative about your brand, website or campaign challenge. Contact our Dubai-based independent agency.'],
    ar: ['تواصل مع مُقرن | ابدأ مشروعك في دبي', 'أخبر مُقرن عن تحديات علامتك أو موقعك أو حملتك وتواصل مع وكالتنا الإبداعية المستقلة في دبي.'],
  },
  ...Object.fromEntries(workProjects.map(project => [`/work/${project.slug}`, {
    en: [`${project.title.en} | ${project.discipline.en} Study | MUGRAN`, project.description.en],
    ar: [`${project.title.ar} | دراسة إبداعية في ${project.discipline.ar} | مقرن`, project.description.ar],
  }])),
};

export function getRouteInfo(pathname) {
  const language = pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
  const barePath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  const known = Boolean(pages[barePath]);
  const path = known ? barePath : '/';
  const canonicalPath = language === 'ar' ? `/ar${path === '/' ? '' : path}` : (path === '/' ? '/' : `/en${path}`);
  return { language, path, canonicalPath, isAlias: pathname !== canonicalPath, known };
}

export function getPageMetadata(pathname) {
  const { language, path, canonicalPath, isAlias, known } = getRouteInfo(pathname);
  if (!known) return { title: 'Page not found | Mugran Creative', robots: { index: false, follow: true } };
  const [title, description] = pages[path][language];
  const englishPath = path === '/' ? '/' : `/en${path}`;
  const arabicPath = `/ar${path === '/' ? '' : path}`;
  const project = path.startsWith('/work/') ? findWorkProject(path.slice('/work/'.length)) : undefined;
  const preview = project?.visuals[0];
  const pageImages = {
    '/about': '/images/studio/about-horizon.webp',
    '/work': workProjects[0].visuals[0].src,
    '/services/web': '/images/studio/mugran-laptop-blue-rocks.webp',
  };
  const image = preview?.src ?? pageImages[path];
  return {
    metadataBase: new URL(siteUrl), title, description,
    robots: { index: !isAlias, follow: true },
    alternates: { canonical: canonicalPath, languages: { en: englishPath, ar: arabicPath, 'x-default': englishPath } },
    openGraph: {
      type: 'website', siteName: businessIdentity.name, locale: language === 'ar' ? 'ar_AE' : 'en_AE',
      alternateLocale: language === 'ar' ? ['en_AE'] : ['ar_AE'], url: canonicalPath, title, description,
      ...(image && { images: [{ url: image, alt: preview?.alt[language] ?? title }] }),
    },
    twitter: { card: 'summary', title, description },
    icons: [{ rel: 'icon', url: '/gr logo.svg' }],
  };
}

export function getPageSchema(pathname) {
  const { language, path, canonicalPath, known } = getRouteInfo(pathname);
  if (!known) return null;
  const [title, description] = pages[path][language];
  const url = `${siteUrl}${canonicalPath}`;
  const organization = {
    '@type': 'Organization', '@id': businessIdentity.organizationId, name: businessIdentity.name,
    url: `${siteUrl}/`, email: businessIdentity.email,
    sameAs: businessIdentity.socialProfiles.map(({ url: profileUrl }) => profileUrl),
    contactPoint: {
      '@type': 'ContactPoint', contactType: 'customer service',
      telephone: businessIdentity.whatsapp.telephone, url: businessIdentity.whatsapp.url,
      availableLanguage: ['en', 'ar'],
    },
    areaServed: [{ '@type': 'AdministrativeArea', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
  };
  const website = { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: businessIdentity.name, publisher: { '@id': organization['@id'] } };
  const webpage = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: language, isPartOf: { '@id': website['@id'] }, about: { '@id': organization['@id'] } };
  const graph = [organization, website, webpage];
  const serviceNames = {
    '/services/brand': { en: 'Brand Strategy and Identity', ar: 'استراتيجية العلامة والهوية البصرية' },
    '/services/web': { en: 'Website Design and Digital Experiences', ar: 'تصميم المواقع والتجارب الرقمية' },
    '/services/creative': { en: 'Creative Direction and Campaigns', ar: 'التوجيه الإبداعي والحملات' },
  };
  if (serviceNames[path]) {
    const service = {
      '@type': 'Service', '@id': `${url}#service`, url,
      name: serviceNames[path][language], description,
      provider: { '@id': organization['@id'] },
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      mainEntityOfPage: { '@id': webpage['@id'] },
    };
    webpage.mainEntity = { '@id': service['@id'] };
    graph.push(service);
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
