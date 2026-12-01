import { MetadataRoute } from 'next';
import { getBlogs, getProjects } from '@/lib/strapi';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://drawstudio.in';

  // Base static routes
  const routes = [
    '',
    '/about',
    '/contact',
    '/journal',
    '/projects',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic journal entries
  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const rawBlogs = await getBlogs();
    blogEntries = (rawBlogs.data || []).map((blog) => ({
      url: `${baseUrl}/journal/${blog.Slug}`,
      lastModified: new Date(blog.updatedAt || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));
  } catch (e) {
    console.error('[Sitemap] Failed to fetch blogs:', e);
  }

  // Dynamic project entries
  let projectEntries: MetadataRoute.Sitemap = [];
  try {
    const rawProjects = await getProjects();
    projectEntries = (rawProjects.data || []).map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: new Date(project.updatedAt || new Date()),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error('[Sitemap] Failed to fetch projects:', e);
  }

  return [...routes, ...blogEntries, ...projectEntries];
}
