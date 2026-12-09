import { getCampaignVideo, siteUrl } from '../../lib/seo';
import { campaignFilmProjects } from '../../lib/workProjects';

export const dynamic = 'force-static';

function xmlText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function GET() {
  const entries = campaignFilmProjects.flatMap(project => ['en', 'ar'].map(language => {
    const video = getCampaignVideo(project, language);
    return `  <url>
    <loc>${xmlText(`${siteUrl}/${language}/work/${project.slug}/film`)}</loc>
    <video:video>
      <video:thumbnail_loc>${xmlText(video.thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${xmlText(video.name)}</video:title>
      <video:description>${xmlText(video.description)}</video:description>
      <video:content_loc>${xmlText(video.contentUrl)}</video:content_loc>
      <video:duration>${Math.round(project.film.durationSeconds)}</video:duration>
      <video:publication_date>${video.uploadDate}</video:publication_date>
    </video:video>
  </url>`;
  }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join('\n')}
</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
