import { notFound } from 'next/navigation';
import { CampaignPage } from '../../../../components/StudioWork';
import { findWorkProject, workProjects } from '../../../../lib/workProjects';

export const dynamicParams = false;
export function generateStaticParams() { return workProjects.map(({ slug }) => ({ slug })); }

export default function Page({ params }) {
  const project = findWorkProject(params.slug);
  if (!project) notFound();
  return <CampaignPage project={project} lang="en" />;
}
