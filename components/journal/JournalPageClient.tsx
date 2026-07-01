'use client';

/**
 * JournalPageClient
 *
 * Responsibility: Interactive shell for the Journal listing page.
 *
 * This component:
 *   - Receives pre-fetched, pre-mapped posts from the Server Component
 *   - Owns filter state, sort state, and derived filtered/sorted posts
 *   - Handles all three content states: zero / one / multiple posts
 *   - Handles the Strapi error state (CMS unavailable)
 *   - Renders FeaturedPost, JournalFilters, JournalGrid
 *
 * This component MUST NOT:
 *   - Fetch data
 *   - Import from lib/strapi.ts
 *   - Import from lib/mappers/
 *   - Import from data/journal.ts
 */

import React, { useState, useMemo } from 'react';
import FeaturedPost from '@/components/journal/FeaturedPost';
import JournalFilters from '@/components/journal/JournalFilters';
import JournalGrid from '@/components/journal/JournalGrid';
import type { JournalPost } from '@/types/journal';
import styles from './Journal.module.css';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface JournalPageClientProps {
  /** All posts returned from Strapi (including the featured post). */
  allPosts: JournalPost[];

  /**
   * The post to display in the hero/featured slot.
   * null when CMS returns zero posts.
   */
  featuredPost: JournalPost | null;

  /**
   * Non-null when the Strapi fetch threw an error.
   * The page renders a friendly error state instead of crashing.
   */
  fetchError: string | null;
}

// ---------------------------------------------------------------------------
// Empty / error state UI
// ---------------------------------------------------------------------------

function EmptyState({ message }: { message: string }) {
  return (
    <div className={styles.emptyState}>
      <p className={styles.emptyStateText}>{message}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function JournalPageClient({
  allPosts,
  featuredPost,
  fetchError,
}: JournalPageClientProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Posts that go into the grid (everything except the featured post).
  const gridPosts = useMemo(() => {
    if (!featuredPost) return allPosts;
    return allPosts.filter((p) => p.id !== featuredPost.id);
  }, [allPosts, featuredPost]);

  // Apply category filter then sort to the grid posts.
  const filteredAndSorted = useMemo(() => {
    let posts = activeFilter === 'All'
      ? gridPosts
      : gridPosts.filter((p) => p.category === activeFilter);

    return [...posts].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortBy === 'Newest' ? dateB - dateA : dateA - dateB;
    });
  }, [gridPosts, activeFilter, sortBy]);

  // -------------------------------------------------------------------------
  // State 0 — Strapi could not be reached
  // -------------------------------------------------------------------------
  if (fetchError) {
    return (
      <EmptyState message="Our journal is temporarily unavailable. Please check back shortly." />
    );
  }

  // -------------------------------------------------------------------------
  // State 1 — CMS is healthy but has zero posts
  // -------------------------------------------------------------------------
  if (allPosts.length === 0) {
    return (
      <EmptyState message="No journal posts yet. Check back soon." />
    );
  }

  // -------------------------------------------------------------------------
  // State 2 — Exactly one post: show as featured, render empty grid message
  // State 3 — Multiple posts: full layout
  // Both share the same JSX; grid gracefully handles an empty array.
  // -------------------------------------------------------------------------
  return (
    <>
      {/* Featured hero — always present when there is at least one post */}
      {featuredPost && (
        <div className={styles.featuredSection}>
          <FeaturedPost post={featuredPost} />
        </div>
      )}

      {/* Filters — only shown when there are grid posts to filter */}
      {gridPosts.length > 0 && (
        <JournalFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      )}

      {/* Grid */}
      {gridPosts.length === 0 ? (
        <EmptyState message="Only one post so far — more coming soon." />
      ) : (
        <JournalGrid posts={filteredAndSorted} />
      )}

      {/* Scroll breathing room */}
      <div style={{ height: '10vh' }} />
    </>
  );
}
