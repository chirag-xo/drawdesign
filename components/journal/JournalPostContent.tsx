'use client';

/**
 * JournalPostContent
 *
 * Responsibility: Render the rich text article content using the official
 * Strapi Blocks Renderer.
 *
 * This component:
 *   - Expects content as BlocksContent (JSON array)
 *   - Parses Heading 2 nodes synchronously during render (improving SSR & avoiding hydration layour shifts)
 *   - Generates matching slug IDs recursively by extracting text from leaf Text elements
 *   - Handles missing, null, or invalid content states gracefully
 *   - Retains all visual animations, styles, layout columns, and GSAP scroll indicators
 */

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { TableOfContents } from './TableOfContents';
import { SocialShare } from './SocialShare';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';
import styles from '../../app/journal/[slug]/journal-post.module.css';

// ---------------------------------------------------------------------------
// Interfaces & Types
// ---------------------------------------------------------------------------

interface Heading {
  id: string;
  text: string;
}

interface JournalPostContentProps {
  content: BlocksContent | undefined;
  excerpt: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Recursively extract plain text from React node children.
 *
 * Overridden to check for node.props.text:
 *   @strapi/blocks-react-renderer renders leaf nodes as Text components
 *   where the raw text string is stored in node.props.text rather than node.props.children.
 */
function extractText(node: React.ReactNode): string {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return node.toString();
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (React.isValidElement(node)) {
    const props = node.props as any;
    if (props && typeof props.text === 'string') {
      return props.text;
    }
    return extractText(props.children);
  }
  return '';
}

/**
 * Extract plain text from raw Strapi block children JSON tree.
 * Used during the render-phase useMemo loop to construct TOC headings.
 */
function getBlockText(block: any): string {
  if (!block || !Array.isArray(block.children)) return '';
  return block.children.map((child: any) => child.text || '').join('');
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const JournalPostContent = ({ content, excerpt }: JournalPostContentProps) => {
  const [activeId, setActiveId] = useState('');
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // -------------------------------------------------------------------------
  // TOC Heading Discovery — Synchronous
  // Computes the headings during render so the Table of Contents renders
  // on the server (SSR) identically to the client, preventing hydration mismatches.
  // -------------------------------------------------------------------------
  const headings = useMemo<Heading[]>(() => {
    if (!content || !Array.isArray(content)) return [];

    const detectedHeadings: Heading[] = [];
    
    content.forEach((block: any) => {
      if (block.type === 'heading' && (block.level === 1 || block.level === 2)) {
        const text = getBlockText(block);
        const id = text.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-');
        detectedHeadings.push({ id, text });
      }
    });
    
    return detectedHeadings;
  }, [content]);

  // -------------------------------------------------------------------------
  // Intersection Observer for Table of Contents active states
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            setCompletedSections((prev) => {
              const next = new Set(prev);
              next.add(entry.target.id);
              return next;
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  // -------------------------------------------------------------------------
  // Scroll progress handler
  // -------------------------------------------------------------------------
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const element = contentRef.current;
      const scrolled = window.scrollY - (element.offsetTop - 100);
      const totalHeight = element.scrollHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalHeight));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // -------------------------------------------------------------------------
  // Memoized Block Renderers
  // Prevents components (like AnimatedHeading) from being unmounted and
  // remounted on every state change / scroll trigger (eliminates lag/glitches).
  // -------------------------------------------------------------------------
  const blockComponents = useMemo(() => ({
    heading: ({ children, level }: { children: React.ReactNode; level: number }) => {
      if (level === 1 || level === 2) {
        const text = extractText(children);
        const id = text.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-');
        return (
          <AnimatedHeading elementType="h2" id={id} className={styles.sectionHeading}>
            {children}
          </AnimatedHeading>
        );
      }
      // Standard semantic tags for all other heading levels
      const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
      return <HeadingTag>{children}</HeadingTag>;
    },
    // Standard paragraphs
    paragraph: ({ children }: { children: React.ReactNode }) => <p>{children}</p>,
    // Custom renderers for lists, quotes, and links
    list: ({ children, format }: { children: React.ReactNode; format: 'ordered' | 'unordered' }) => {
      if (format === 'ordered') return <ol>{children}</ol>;
      return <ul>{children}</ul>;
    },
    'list-item': ({ children }: { children: React.ReactNode }) => <li>{children}</li>,
    quote: ({ children }: { children: React.ReactNode }) => <blockquote>{children}</blockquote>,
    link: ({ children, url }: { children: React.ReactNode; url: string }) => <a href={url}>{children}</a>,
  }), []);

  // -------------------------------------------------------------------------
  // Render guard for empty, null, or malformed content
  // Keeps layout structure in place but shows a friendly notice.
  // -------------------------------------------------------------------------
  const renderBody = () => {
    if (!content || !Array.isArray(content) || content.length === 0) {
      return (
        <div style={{ padding: '40px 0', opacity: 0.6, fontStyle: 'italic' }}>
          No content is available for this article.
        </div>
      );
    }

    return (
      <BlocksRenderer
        content={content}
        blocks={blockComponents as any}
      />
    );
  };

  return (
    <div className={styles.layoutWrapper} ref={contentRef}>
      <aside className={styles.sidebarLeft}>
        <TableOfContents 
          headings={headings} 
          activeId={activeId} 
          completedSections={completedSections}
          progress={scrollProgress}
        />
      </aside>

      <div className={styles.mainContent}>
        <div className={styles.excerpt}>
          {excerpt}
        </div>
        <div className={styles.content}>
          {renderBody()}
        </div>
      </div>

      <aside className={styles.sidebarRight}>
        <SocialShare />
      </aside>
    </div>
  );
};
