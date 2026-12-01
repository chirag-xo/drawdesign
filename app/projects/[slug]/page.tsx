import { notFound } from 'next/navigation';
import { getProjects, getProjectBySlug } from '@/lib/strapi';
import { mapProjectToProject, mapProjectsToProjects } from '@/lib/mappers/projectMapper';
import ProjectCaseStudyClient from '@/components/projects/ProjectCaseStudyClient';
import { fallbackProjects } from '@/data/fallback-projects';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props) {
  let project = fallbackProjects.find((p) => p.slug === params.slug);

  try {
    const rawProject = await getProjectBySlug(params.slug);
    if (rawProject) {
      project = mapProjectToProject(rawProject);
    }
  } catch (error) {
    console.warn('Using fallback for project metadata:', error);
  }

  if (!project) return {};

  return {
    title: `${project.seoTitle || project.title} — DRAW Studio`,
    description: project.seoDesc || project.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  let project = fallbackProjects.find((p) => p.slug === params.slug);

  try {
    const rawProject = await getProjectBySlug(params.slug);
    if (rawProject) {
      project = mapProjectToProject(rawProject);
    }
  } catch (error) {
    console.warn('Using fallback for project details:', error);
  }

  if (!project) {
    notFound();
  }

  // Fetch ordered project list to determine the next project in sequence
  let allProjects = fallbackProjects;
  try {
    const allProjectsResponse = await getProjects();
    if (allProjectsResponse?.data && allProjectsResponse.data.length > 0) {
      allProjects = mapProjectsToProjects(allProjectsResponse.data);
    }
  } catch (error) {
    console.warn('Using fallback for all projects sequence:', error);
  }
  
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

