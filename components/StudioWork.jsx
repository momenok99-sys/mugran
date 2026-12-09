'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowDown, FiPause, FiPlay } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { workProjects } from '../lib/workProjects';
import { Arrow, TextLink } from './EditorialPage';
import { EditorialImage, EditorialTitle, InnerEditorial } from './InnerEditorial';
import ViewportFilm from './ViewportFilm';
import { useWorkExhibition } from './useWorkExhibition';
import './WorkExhibition.css';

const copy = {
  en: {
    title: 'Ideas into impact.', intro: 'From a single reference to an entire visual world.',
    workflow: ['Creativity,', 'engineered.'], workflowFilm: 'MUGRAN’s node-based creative production workflow',
    scroll: 'Scroll to explore', pause: 'Pause background video', play: 'Play background video', open: 'View case study',
    chapters: ['SAVY', 'Caleums', 'Angels’ Share by Kilian', 'Handbag Campaign'],
    study: 'Independent creative study', product: 'Original product', visuals: 'Campaign visuals', film: 'Campaign film', all: 'All projects', next: 'Next project',
  },
  ar: {
    title: 'من الفكرة إلى الأثــر.', intro: 'من صورة واحدة إلى عالم بصري متكامل.',
    workflow: ['الإبداع،', 'بمنهجية متكاملة.'], workflowFilm: 'سير عمل الإنتاج الإبداعي القائم على العُقد في مقرن',
    scroll: 'تصفّح الأعمال', pause: 'أوقف فيديو الخلفية مؤقتاً', play: 'شغّل فيديو الخلفية', open: 'شاهد دراسة المشروع',
    chapters: ['سافي', 'كاليومز', 'أنجلز شير من كيليان', 'حملة حقيبة يد'],
    study: 'دراسة إبداعية مستقلة', product: 'المنتج الأصلي', visuals: 'صور الحملة', film: 'فيلم الحملة', all: 'جميع المشاريع', next: 'المشروع التالي',
  },
};

const routeFor = (lang, project) => `/${lang}/work/${project.slug}`;

function WorkHero({ t }) {
  const hero = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const film = hero.current.querySelector('video');
    const sync = () => setPlaying(!film.paused);
    film.addEventListener('play', sync);
    film.addEventListener('pause', sync);
    sync();
    return () => { film.removeEventListener('play', sync); film.removeEventListener('pause', sync); };
  }, []);

  function toggleVideo() {
    const film = hero.current.querySelector('video');
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  }

  return (
    <header className="work-hero" ref={hero}>
      <div className="work-hero-screen">
        <div className="work-hero-frame">
          <ViewportFilm src="/videos/projects/node-workflow.mp4" poster="/images/projects/node-workflow.webp" label={t.workflowFilm} autoplay cover />
          <div className="work-hero-shade" aria-hidden="true" />
        </div>
        <div className="folio-shell work-hero-copy">
          <EditorialTitle lines={t.workflow} />
          <div className="work-hero-detail">
            <p>{t.intro}</p>
            <div className="work-hero-actions">
              <a href="#campaign-showcase">{t.scroll}<FiArrowDown aria-hidden="true" /></a>
              <button type="button" onClick={toggleVideo} aria-label={playing ? t.pause : t.play}>
                {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

const number = index => String(index + 1).padStart(2, '0');

function WorkChapter({ project, index, lang, t }) {
  const primary = project.visuals[0];
  const companion = project.visuals[1];
  return (
    <article className={`work-chapter work-chapter-${project.slug}`} id={`campaign-${project.slug}`} data-work-chapter tabIndex={-1}>
      <header className="work-chapter-heading">
        <span className="work-chapter-count" dir="ltr">{number(index)} / {number(workProjects.length - 1)}</span>
        <h3>{t.chapters[index]}</h3>
        <p className="work-chapter-discipline">{project.discipline[lang]}</p>
        <p>{t.study}</p>
      </header>
      <figure className="work-chapter-primary">
        <img src={primary.src} alt={primary.alt[lang]} loading={index ? 'lazy' : 'eager'} decoding="async" />
      </figure>
      <div className="work-chapter-support">
        <EditorialImage src={companion.src} alt={companion.alt[lang]} className="work-chapter-companion" />
        {project.reference && <figure className="work-chapter-product">
          <img src={project.reference.src} alt={project.reference.alt[lang]} loading="lazy" decoding="async" />
          <figcaption>{t.product}</figcaption>
        </figure>}
      </div>
      <div className="work-chapter-actions">
        <TextLink href={routeFor(lang, project)}>{t.open}</TextLink>
        {project.film && <details className="work-chapter-film">
          <summary>{t.film}</summary>
          <ViewportFilm {...project.film} poster={primary.src} label={`${project.title[lang]} · ${t.film}`} />
        </details>}
      </div>
    </article>
  );
}

export function StudioWork() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const project = workProjects[active];
  useWorkExhibition(root, setActive);
  return (
    <InnerEditorial variant="work">
      <div className="work-immersive" ref={root}>
        <WorkHero t={t} />
        <section id="campaign-showcase" className="work-exhibition" data-active={project.slug} aria-labelledby="work-exhibition-heading">
          <div className="folio-shell work-exhibition-intro">
            <h2 id="work-exhibition-heading">{t.title}</h2>
          </div>
          <div className="folio-shell work-exhibition-grid">
            <div className="work-stage">
              <Link className="work-stage-link" href={routeFor(lang, project)} aria-label={`${t.open} · ${t.chapters[active]}`}
                aria-describedby="work-stage-image-description">
                <div className="work-stage-media" aria-hidden="true">
                  {workProjects.map((item, index) => (
                    <div key={item.slug} className={`work-stage-scene work-stage-${item.slug}`} data-work-scene>
                      <img src={item.visuals[0].src} alt="" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                    </div>
                  ))}
                </div>
                <div className="work-stage-caption" aria-hidden="true">
                  <span className="work-stage-count" dir="ltr">{number(active)} / {number(workProjects.length - 1)}</span>
                  <span className="work-stage-title"><span key={project.slug}>{t.chapters[active]}</span></span><Arrow />
                </div>
              </Link>
              <span id="work-stage-image-description" className="work-sr-only">{project.visuals[0].alt[lang]}</span>
            </div>
            <div className="work-chapters">
              {workProjects.map((item, index) => <WorkChapter key={item.slug} project={item} index={index} lang={lang} t={t} />)}
            </div>
          </div>
        </section>
      </div>
    </InnerEditorial>
  );
}

export function CampaignPage({ project, lang }) {
  const t = copy[lang];
  const projectIndex = workProjects.findIndex(item => item.slug === project.slug);
  const following = workProjects[(projectIndex + 1) % workProjects.length];
  return (
    <InnerEditorial variant="campaign">
      <article className={`campaign-story campaign-story-${project.slug}`}>
        <header className="folio-shell inner-hero campaign-opening">
          <TextLink href={`/${lang}/work`}>{t.all}</TextLink>
          <p className="campaign-study-label">{t.study}</p>
          <EditorialTitle lines={project.headline?.[lang] ?? [project.title[lang]]} />
          <p className="campaign-lead">{project.description[lang]}</p>
        </header>
        {project.reference && (
          <section className={`folio-shell campaign-reference${project.wideReference ? ' campaign-reference-wide' : ''}`} aria-labelledby="campaign-reference-title">
            <h2 id="campaign-reference-title">{t.product}</h2>
            <EditorialImage src={project.reference.src} alt={project.reference.alt[lang]} priority />
          </section>
        )}
        <section className="folio-shell campaign-visuals" data-image-assembly="18" data-flip-assembly={project.reference ? '' : undefined} aria-labelledby="campaign-visuals-title">
          <h2 id="campaign-visuals-title">{t.visuals}</h2>
          {project.visuals.map((visual, index) => (
            <EditorialImage key={visual.src} priority={!project.reference && index === 0} src={visual.src} alt={visual.alt[lang]}
              drift={index === 0} assembly organic={index === 1} flip={Boolean(project.reference)} />
          ))}
        </section>
        {project.film && (
          <section className="folio-shell campaign-film" aria-labelledby="campaign-film-title">
            <h2 id="campaign-film-title"><Link href={`${routeFor(lang, project)}/film`} aria-label={project.film.title[lang]}>{t.film}</Link></h2>
            <div className="campaign-film-frame" data-inner-reveal>
              <ViewportFilm {...project.film} poster={project.visuals[0].src} label={`${project.title[lang]} · ${t.film}`} />
            </div>
          </section>
        )}
        <nav className="folio-shell campaign-next" aria-label={t.next}>
          <Link href={routeFor(lang, following)}>
            <div><p>{t.next}</p><h2>{following.title[lang]}</h2></div><Arrow />
          </Link>
        </nav>
      </article>
    </InnerEditorial>
  );
}
