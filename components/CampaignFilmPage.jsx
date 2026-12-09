import { notFound } from 'next/navigation';
import { campaignFilmProjects, findWorkProject } from '../lib/workProjects';
import { TextLink } from './EditorialPage';
import './CampaignFilmPage.css';

export function filmParams() {
  return campaignFilmProjects.map(({ slug }) => ({ slug }));
}

export default function CampaignFilmPage({ slug, lang }) {
  const project = findWorkProject(slug);
  if (!project?.film) notFound();
  const { film } = project;
  return (
    <article className="folio-page film-watch">
      <div className="folio-shell film-watch-layout">
        <h1>{film.title[lang]}</h1>
        <video controls playsInline preload="metadata" src={film.src} poster={project.visuals[0].src}
          aria-label={film.title[lang]} style={{ aspectRatio: film.aspect }} />
        <div className="film-watch-details">
          <p>{film.description[lang]}</p>
          <TextLink href={`/${lang}/work/${slug}`}>{lang === 'ar' ? 'شاهد دراسة المشروع' : 'View case study'}</TextLink>
        </div>
      </div>
    </article>
  );
}
