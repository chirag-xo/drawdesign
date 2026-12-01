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
  StrapiTestimonial,
  StrapiFAQ,
  StrapiTeamMember,
  StrapiMediaItem,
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

const IS_DEV = process.env.NODE_ENV === 'development';
const REVALIDATE_SHORT = IS_DEV ? 0 : 60;
const REVALIDATE_LONG = IS_DEV ? 0 : 300;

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
        ...(process.env.STRAPI_API_TOKEN
          ? { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` }
          : {}),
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
 * Caching: ISR revalidate every 60 seconds (instant in dev).
 */
export async function getBlogs(): Promise<
  StrapiCollectionResponse<StrapiBlog>
> {
  return strapiGet<StrapiCollectionResponse<StrapiBlog>>(
    '/api/blogs?populate=*&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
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
    { next: { revalidate: REVALIDATE_LONG } }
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
    '/api/projects?sort=DisplayOrder:asc&populate=*&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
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
    { next: { revalidate: REVALIDATE_SHORT } }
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
    '/api/projects?filters[ShowInSelectedWork][$eq]=true&sort=SelectedOrder:asc&populate=*&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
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
    '/api/projects?filters[ShowInFeaturedProject][$eq]=true&sort=FeaturedOrder:asc&populate=*&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
  );
}

/**
 * Fetch all published testimonials from Strapi.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getTestimonials(): Promise<
  StrapiCollectionResponse<StrapiTestimonial>
> {
  return strapiGet<StrapiCollectionResponse<StrapiTestimonial>>(
    '/api/testimonials?populate[project][populate]=*&sort=DisplayOrder:asc&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
  );
}

/**
 * Fetch all published FAQs from Strapi.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getFAQs(): Promise<
  StrapiCollectionResponse<StrapiFAQ>
> {
  return strapiGet<StrapiCollectionResponse<StrapiFAQ>>(
    '/api/faqs?populate=*&sort=DisplayOrder:asc&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
  );
}

/**
 * Fetch all published team members from Strapi.
 * Caching: ISR revalidate every 60 seconds.
 */
export async function getTeamMembers(): Promise<
  StrapiCollectionResponse<StrapiTeamMember>
> {
  return strapiGet<StrapiCollectionResponse<StrapiTeamMember>>(
    '/api/team-members?populate=*&sort=DisplayOrder:asc&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
  );
}

/**
 * Fetch all published media items from Strapi.
 * Caching: ISR revalidate every 60 seconds (instant in dev).
 */
export async function getMediaItems(): Promise<
  StrapiCollectionResponse<StrapiMediaItem>
> {
  return strapiGet<StrapiCollectionResponse<StrapiMediaItem>>(
    '/api/media-items?populate=*&sort=DisplayOrder:asc&pagination[pageSize]=100',
    { next: { revalidate: REVALIDATE_SHORT } }
  );
}