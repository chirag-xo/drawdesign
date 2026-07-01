/**
 * Frontend UI contract types for the Journal feature.
 *
 * These types represent the shape consumed by components.
 * They are intentionally decoupled from Strapi's raw API response.
 *
 * Mapping from Strapi → JournalPost is handled in:
 *   lib/mappers/blogMapper.ts  (created in Phase 2)
 */

import type { BlocksContent } from '@strapi/blocks-react-renderer';

export type PostCategory =
  | 'Architecture'
  | 'Interior'
  | 'Design'
  | 'Process';

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;

  /**
   * Rich text content.
   * Phase 1-2: string (from local data)
   * Phase 5+:  BlocksContent (from @strapi/blocks-react-renderer)
   */
  content?: string | BlocksContent;

  /** Human-readable date string, e.g. "12 March 2024" */
  date: string;

  /** Pre-formatted string, e.g. "6 min read" */
  readTime: string;

  category: PostCategory;

  /** Absolute URL (Strapi) or local path (hardcoded data) */
  image: string;

  author: {
    name: string;
    avatar?: string;
  };

  featured?: boolean;

  /** CMS SEO fields — available after Phase 5 */
  seoTitle?: string;
  seoDescription?: string;
}
