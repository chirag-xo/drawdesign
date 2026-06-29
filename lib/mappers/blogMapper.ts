/**
 * Blog Mapper
 *
 * Responsibility: Transform raw Strapi API responses into frontend JournalPost shapes.
 *
 * This file MUST NOT:
 *   - Make HTTP requests
 *   - Import from lib/strapi.ts
 *   - Contain any fetch() calls
 *
 * This file MUST:
 *   - Accept typed Strapi objects
 *   - Return typed JournalPost objects
 *   - Handle all fallbacks and transformations
 *   - Construct image URLs using the environment variable
 */

import type { StrapiBlog } from '@/types/strapi';
import type { JournalPost, PostCategory } from '@/types/journal';

// ---------------------------------------------------------------------------
// Environment — image URL base
// NEXT_PUBLIC_ prefix required: image URLs are used in browser (next/image src)
// ---------------------------------------------------------------------------
const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// ---------------------------------------------------------------------------
// Allowed category values (matches PostCategory union in types/journal.ts)
// ---------------------------------------------------------------------------
const VALID_CATEGORIES: PostCategory[] = [
  'Architecture',
  'Interior',
  'Design',
  'Process',
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Format an ISO date string (e.g. "2024-03-12") into a human-readable
 * display string (e.g. "12 March 2024").
 *
 * Strapi returns publishedDate as a plain date string "YYYY-MM-DD".
 * We append T00:00:00 to force local-midnight parsing and avoid off-by-one
 * day errors caused by UTC interpretation.
 */
function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Resolve the best available image URL from a Strapi media object.
 *
 * Priority: large format → original → placeholder
 *
 * Handles all cases:
 *   - null media object         → '/placeholder.jpg'
 *   - missing/empty url         → '/placeholder.jpg'
 *   - relative path             → prefixed with STRAPI_URL
 *   - already absolute URL      → returned as-is (CDN / S3 / etc.)
 *   - empty string on format url→ falls back via || (not ??)
 *
 * Uses || not ?? for URL fallback:
 *   ?? only guards null/undefined — an empty string passes through.
 *   || guards null, undefined, AND empty string.
 */
function getImageUrl(media: StrapiBlog['featuredImage']): string {
  if (!media) return '/placeholder.jpg';

  // Prefer the large format for better quality; fall back to original.
  // Use || so that an empty string also triggers the fallback.
  const rawUrl = media.formats?.large?.url || media.url;

  if (!rawUrl) return '/placeholder.jpg';

  // Already absolute (e.g. S3, Cloudinary, CDN) — return unchanged.
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return rawUrl;
  }

  // Relative Strapi path — prefix with environment-configured base URL.
  return `${STRAPI_URL}${rawUrl}`;
}

/**
 * Validate that a category string from Strapi is a known PostCategory.
 * Falls back to 'Design' if the value is unknown or missing.
 */
function resolveCategory(rawCategory: string | null | undefined): PostCategory {
  if (rawCategory && (VALID_CATEGORIES as string[]).includes(rawCategory)) {
    return rawCategory as PostCategory;
  }
  return 'Design';
}

// ---------------------------------------------------------------------------
// Primary mapper
// ---------------------------------------------------------------------------

/**
 * Map a single StrapiBlog entry to a JournalPost.
 *
 * Called by lib/strapi.ts after fetching raw data.
 * Never called directly by components.
 */
export function mapBlogToJournalPost(blog: StrapiBlog): JournalPost {
  const imageUrl = getImageUrl(blog.featuredImage);

  return {
    id: blog.id.toString(),
    slug: blog.Slug,
    title: blog.Title,
    excerpt: blog.Excerpt,

    // Content stays as BlocksContent (unknown[]) — rendered in Phase 4.
    // Cast to string here only so the existing JournalPost.content?: string
    // type is satisfied during Phase 2 before the type is updated.
    // This cast will be removed in Phase 4 when content type changes.
    content: undefined,

    date: formatDate(blog.publishedDate),
    readTime: `${blog.readingTime ?? 5} min read`,

    category: resolveCategory(blog.category?.Name),

    image: imageUrl,

    author: {
      // No author relation exists in the Strapi schema.
      // Confirmed from schema.json and live API response.
      name: 'DRAW Studio',
    },

    featured: blog.featured ?? false,

    seoTitle: blog.seoTitle ?? undefined,
    seoDescription: blog.seoDescription ?? undefined,
  };
}

/**
 * Map an array of StrapiBlog entries to JournalPost[].
 * Convenience wrapper used by getBlogs() in lib/strapi.ts.
 */
export function mapBlogsToJournalPosts(blogs: StrapiBlog[]): JournalPost[] {
  return blogs.map(mapBlogToJournalPost);
}
