import ProjectsSlider from '@/components/projects/ProjectsSlider';
import { getProjects } from '@/lib/strapi';
import { mapProjectsToProjects } from '@/lib/mappers/projectMapper';

export default async function ProjectsPage() {
  const projectsResponse = await getProjects();
  const projects = mapProjectsToProjects(projectsResponse.data || []);

  return <ProjectsSlider projects={projects} />;
}
