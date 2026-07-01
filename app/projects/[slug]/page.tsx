import { notFound } from 'next/navigation';
import { getProjects, getProjectBySlug } from '@/lib/strapi';
import { mapProjectToProject, mapProjectsToProjects } from '@/lib/mappers/projectMapper';
import ProjectCaseStudyClient from '@/components/projects/ProjectCaseStudyClient';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props) {
  const rawProject = await getProjectBySlug(params.slug);
  if (!rawProject) return {};

  const project = mapProjectToProject(rawProject);

  return {
    title: `${project.seoTitle || project.title} — DRAW Studio`,
    description: project.seoDesc || project.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const rawProject = await getProjectBySlug(params.slug);
  if (!rawProject) {
    notFound();
  }

  const project = mapProjectToProject(rawProject);

  // Fetch ordered project list to determine the next project in sequence
  const allProjectsResponse = await getProjects();
  const allProjects = mapProjectsToProjects(allProjectsResponse.data || []);
  
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects.length > 0
    ? allProjects[(currentIndex + 1) % allProjects.length]
    : project;

  return (
    <ProjectCaseStudyClient 
      project={project} 
      nextProject={nextProject} 
    />
  );
}
