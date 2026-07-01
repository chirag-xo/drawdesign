/**
 * Strapi API Client
 *
 * Responsibility: HTTP requests to the Strapi REST API.
 *
 * This file MUST NOT:
 *   - Transform data
 *   - Import from lib/mappers/
 *   - Import from types/journal.ts
 *   - Return JournalPost objects
 *
 * This file MUST:
 *   - Handle all HTTP communication
 *   - Read environment variables
 *   - Throw meaningful errors on failure
 *   - Return raw typed Strapi responses
 *
 * Mapping from raw response → JournalPost is handled in:
 *   lib/mappers/blogMapper.ts
 */

import type {
  StrapiCollectionResponse,
  StrapiBlog,
  StrapiProject,
} from '@/types/strapi';

// ---------------------------------------------------------------------------
// Environment
//
// Server Components (app/journal/page.tsx, app/journal/[slug]/page.tsx) run
// on the server and can access STRAPI_URL (no NEXT_PUBLIC_ prefix).
//
// This file is imported only by Server Components and lib/mappers/.
// It must NEVER be imported by a 'use client' component directly.
// ---------------------------------------------------------------------------
const STRAPI_URL =
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  'http://localhost:1337';

// ---------------------------------------------------------------------------
// Internal fetch helper
// ---------------------------------------------------------------------------

/**
 * Perform a GET request against the Strapi API.
 * Throws a descriptive error if the response is not OK.
 */
async function strapiGet<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const url = `${STRAPI_URL}${path}`;

  let res: Response;

  try {
    res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...init,
    });
  } catch (err) {
    throw new Error(
      `[Strapi] Network error fetching ${url}: ${(err as Error).message}`
    );
  }

  if (!res.ok) {
    throw new Error(
      `[Strapi] HTTP ${res.status} ${res.statusText} — ${url}`
    );
  }

  const json = await res.json() as T;
  return json;
}

// ---------------------------------------------------------------------------
// Public API functions — return RAW Strapi response types
// ---------------------------------------------------------------------------

/**
 * Fetch all published blog entries from Strapi.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getBlogs(): Promise<
  StrapiCollectionResponse<StrapiBlog>
> {
  return strapiGet<StrapiCollectionResponse<StrapiBlog>>(
    '/api/blogs?populate=*',
    { next: { revalidate: 60 } }
  );
}

/**
 * Fetch a single blog entry by its Slug field.
 * Returns null if no entry matches the slug.
 */
export async function getBlogBySlug(
  slug: string
): Promise<StrapiBlog | null> {
  const response = await strapiGet<StrapiCollectionResponse<StrapiBlog>>(
    `/api/blogs?filters[Slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    { next: { revalidate: 300 } }
  );

  if (!response.data || response.data.length === 0) {
    return null;
  }

  return response.data[0];
}

/**
 * Fetch all published projects from Strapi.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getProjects(): Promise<
  StrapiCollectionResponse<StrapiProject>
> {
  return strapiGet<StrapiCollectionResponse<StrapiProject>>(
    '/api/projects?sort=DisplayOrder:asc&populate=*',
    { next: { revalidate: 60 } }
  );
}

/**
 * Fetch a single project entry by its slug field.
 * Returns null if no entry matches the slug.
 */
export async function getProjectBySlug(
  slug: string
): Promise<StrapiProject | null> {
  const response = await strapiGet<StrapiCollectionResponse<StrapiProject>>(
    `/api/projects?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    { next: { revalidate: 300 } }
  );

  if (!response.data || response.data.length === 0) {
    return null;
  }

  return response.data[0];
}

/**
 * Fetch selected projects from Strapi, filtered by ShowInSelectedWork and sorted by SelectedOrder.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getSelectedProjects(): Promise<
  StrapiCollectionResponse<StrapiProject>
> {
  return strapiGet<StrapiCollectionResponse<StrapiProject>>(
    '/api/projects?filters[ShowInSelectedWork][$eq]=true&sort=SelectedOrder:asc&populate=*',
    { next: { revalidate: 60 } }
  );
}

/**
 * Fetch featured projects from Strapi, filtered by ShowInFeaturedProject and sorted by FeaturedOrder.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getFeaturedProjects(): Promise<
  StrapiCollectionResponse<StrapiProject>
> {
  return strapiGet<StrapiCollectionResponse<StrapiProject>>(
    '/api/projects?filters[ShowInFeaturedProject][$eq]=true&sort=FeaturedOrder:asc&populate=*',
    { next: { revalidate: 60 } }
  );
}