/**
 * Project Mapper
 *
 * Responsibility: Transform raw Strapi API responses into frontend Project shapes.
 *
 * This file MUST NOT:
 *   - Make HTTP requests
 *   - Import from lib/strapi.ts
 *   - Contain any fetch() calls
 *
 * This file MUST:
 *   - Accept typed Strapi objects
 *   - Return typed Project objects
 *   - Handle all fallbacks and transformations
 *   - Reuse getImageUrl from blogMapper.ts
 */

import type { StrapiProject } from '@/types/strapi';
import type { Project } from '@/types/project';
import type { BlocksContent } from '@strapi/blocks-react-renderer';
import { getImageUrl } from './blogMapper';

interface BlockNode {
  type?: string;
  children?: Array<{ text?: string }>;
}

/**
 * Extract the first paragraph text from blocks description to use as tagline.
 */
function extractTagline(description: unknown[]): string {
  if (!Array.isArray(description)) return '';
  const firstParagraph = description.find(
    (block): block is BlockNode =>
      typeof block === 'object' && block !== null && (block as BlockNode).type === 'paragraph'
  );
  if (!firstParagraph || !Array.isArray(firstParagraph.children)) return '';
  return firstParagraph.children
    .map((child) => child?.text || '')
    .join('')
    .trim();
}

/**
 * Map a single StrapiProject entry to a Project.
 */
export function mapProjectToProject(blog: StrapiProject): Project {
  const categoriesList = blog.categories?.map((c) => c.Name) || [];
  const primaryCategory = categoriesList[0] || 'Design';

  return {
    id: blog.id.toString(),
    slug: blog.slug,
    title: blog.Title,
    tagline: extractTagline(blog.Description),
    location: blog.Location,
    year: String(blog.CompletionYear),
    img: getImageUrl(blog.CoverImage),
    heroImg: getImageUrl(blog.HeroImage),
    category: primaryCategory,
    categories: categoriesList,
    area: blog.Area,
    description: blog.Description as BlocksContent,
    challenge: (blog.Challenge || []) as BlocksContent,
    solution: (blog.Solution || []) as BlocksContent,
    gallery: blog.Gallery?.map((media) => getImageUrl(media)) || [],
    featured: blog.ShowInFeaturedProject,
    featuredOrder: blog.FeaturedOrder,
    selected: blog.ShowInSelectedWork,
    selectedOrder: blog.SelectedOrder,
    seoTitle: blog.seoTitle ?? undefined,
    seoDesc: blog.seoDesc ?? undefined,
    ogImage: blog.ogImage ? getImageUrl(blog.ogImage) : undefined,
  };
}

/**
 * Map an array of StrapiProject entries to Project[].
 */
export function mapProjectsToProjects(projects: StrapiProject[]): Project[] {
  return projects.map(mapProjectToProject);
}
