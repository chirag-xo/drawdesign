'use client';

import React from 'react';
import Link from 'next/link';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import { journalPosts } from '@/data/journal';
import JournalCard from '@/components/journal/JournalCard';
import styles from '@/components/journal/Journal.module.css';

const RecentJournal: React.FC = () => {
  // Get top 3 most recent blogs
  const recentPosts = [...journalPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <section 
      style={{ 
        padding: 'clamp(60px, 8vw, 100px) 0',
        backgroundColor: 'var(--color-bg-white)',
        width: '100%'
      }}
    >
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 4%' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 60px)' }}>
          <p 
            style={{ 
              fontFamily: 'var(--font-ui)', 
              fontSize: '11px', 
              letterSpacing: '0.25em', 
              textTransform: 'uppercase', 
              color: 'rgba(0,0,0,0.35)',
              marginBottom: '16px'
            }}
          >
            Insights & Musings
          </p>
          <AnimatedHeading 
            elementType="h2"
            style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 300,
              color: 'var(--color-text-primary)'
            }}
          >
            Recent Journal
          </AnimatedHeading>
        </div>

        <div className={styles.grid}>
          {recentPosts.map((post) => (
            <JournalCard key={post.id} post={post} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link
            href="/journal"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: 'var(--font-ui)',
              fontSize: '11px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#0D0D0D',
              textDecoration: 'none',
              padding: '14px 32px',
              border: '1px solid rgba(0,0,0,0.15)',
              borderRadius: '100px',
              transition: 'all 0.4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#0D0D0D';
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.borderColor = '#0D0D0D';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#0D0D0D';
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)';
            }}
          >
            Read All Posts
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path 
                d="M1 6H11M11 6L6 1M11 6L6 11" 
                stroke="currentColor" 
                strokeWidth="1.2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentJournal;
