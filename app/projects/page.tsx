import ProjectsSlider from '@/components/projects/ProjectsSlider';
import { getProjects } from '@/lib/strapi';
import { mapProjectsToProjects } from '@/lib/mappers/projectMapper';
import { fallbackProjects } from '@/data/fallback-projects';

export default async function ProjectsPage() {
  let projects = fallbackProjects;

  try {
    const projectsResponse = await getProjects();
    if (projectsResponse?.data && projectsResponse.data.length > 0) {
      projects = mapProjectsToProjects(projectsResponse.data);
    }
  } catch (error) {
    console.warn('Using fallback for Projects page:', error);
  }

  return <ProjectsSlider projects={projects} />;
}

