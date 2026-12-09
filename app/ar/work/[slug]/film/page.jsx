import CampaignFilmPage, { filmParams } from '../../../../../components/CampaignFilmPage';

export const dynamicParams = false;
export function generateStaticParams() { return filmParams(); }

export default function Page({ params }) {
  return <CampaignFilmPage slug={params.slug} lang="ar" />;
}
