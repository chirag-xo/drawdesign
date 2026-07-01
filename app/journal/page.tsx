/**
 * Journal Listing Page — Server Component
 *
 * Responsibility:
 *   - Fetch all blog posts from Strapi
 *   - Map raw Strapi responses to JournalPost shapes
 *   - Determine the featured post
 *   - Handle Strapi unavailability gracefully (never crash)
 *   - Pass results to JournalPageClient for interactive rendering
 *
 * This file MUST NOT:
 *   - Use useState, useEffect, or any React hooks
 *   - Import from data/journal.ts
 *   - Render any interactive UI directly
 */

import { getBlogs } from '@/lib/strapi';
import { mapBlogsToJournalPosts } from '@/lib/mappers/blogMapper';
import JournalPageClient from '@/components/journal/JournalPageClient';
import type { JournalPost } from '@/types/journal';
import styles from './journal.module.css';

export const metadata = {
  title: 'Journal — DRAW Studio',
  description: 'Thoughts on architecture, interior design, materials, and process from DRAW Studio.',
};

export default async function JournalPage() {
  let posts: JournalPost[] = [];
  let fetchError: string | null = null;

  // ---------------------------------------------------------------------------
  // Fetch — graceful: Strapi being unreachable must not crash the page
  // ---------------------------------------------------------------------------
  try {
    const raw = await getBlogs();
    posts = mapBlogsToJournalPosts(raw.data);
  } catch (err) {
    // Log on the server for debugging. Never expose the raw error to the client.
    console.error('[JournalPage] Could not fetch posts from Strapi:', err);
    fetchError = 'strapi_unavailable';
  }

  // ---------------------------------------------------------------------------
  // Featured post selection
  //
  // Priority:
  //   1. Post with featured === true in the CMS
  //   2. First post in the list (fallback)
  //   3. null if the list is empty
  // ---------------------------------------------------------------------------
  const featuredPost: JournalPost | null =
    posts.find((p) => p.featured === true) ?? posts[0] ?? null;

  return (
    <main className={styles.page}>
      <JournalPageClient
        allPosts={posts}
        featuredPost={featuredPost}
        fetchError={fetchError}
      />
    </main>
  );
}
