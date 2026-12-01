'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import type { Testimonial } from '@/types/testimonial';
import styles from './Testimonials.module.css';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  // Combine testimonials (and project images if present) into items
  const baseItems = useMemo(() => {
    if (!testimonials || testimonials.length === 0) return [];

    const items: Array<{ type: 'quote' | 'image'; data: any }> = [];

    for (let i = 0; i < testimonials.length; i++) {
      const t = testimonials[i];
      if (t.project && (t.project.img || (t.project as any).image)) {
        items.push({ type: 'image', data: t.project });
      }
      items.push({ type: 'quote', data: t });
    }

    // Ensure we have enough items in baseItems to exceed ultra-wide viewports comfortably
    let list = [...items];
    while (list.length < 6) {
      list = [...list, ...items];
    }
    return list;
  }, [testimonials]);

  if (!testimonials || testimonials.length === 0 || baseItems.length === 0) {
    return null;
  }

  const renderCard = (
    item: { type: 'quote' | 'image'; data: any },
    index: number,
    trackPrefix: string
  ) => {
    if (item.type === 'image') {
      const project = item.data;
      const imgSrc = project.img || project.image;
      if (!imgSrc) return null;

      return (
        <div
          key={`${trackPrefix}-img-${index}`}
          className={`${styles.card} ${styles.imageCard}`}
        >
          <Image
            src={imgSrc}
            alt={project.title || 'Project showcase'}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 380px"
          />
          <div className={styles.imageOverlay} />
          {project.title && (
            <span className={styles.imageCaption}>{project.title}</span>
          )}
        </div>
      );
    }

    const t = item.data;
    // Highlight specific poetic keywords with the luxury accent serif if present
    const quoteHtml = (t.quote || '')
      .replace(/\bcalm\b/gi, '<span class="font-serif-accent">calm</span>')
      .replace(/\bbalanced\b/gi, '<span class="font-serif-accent">balanced</span>')
      .replace(/\bhonesty\b/gi, '<span class="font-serif-accent">honesty</span>')
      .replace(/\beffortless\b/gi, '<span class="font-serif-accent">effortless</span>')
      .replace(/\bsilence\b/gi, '<span class="font-serif-accent">silence</span>');

    return (
      <div
        key={`${trackPrefix}-quote-${index}`}
        className={`${styles.card} ${styles.quoteCard}`}
      >
        <p
          className={styles.quoteText}
          dangerouslySetInnerHTML={{ __html: `“${quoteHtml}”` }}
        />
        <div className={styles.quoteMetadata}>
          <p className={styles.author}>{t.name}</p>
          <p className={styles.role}>
            {[t.role, t.company].filter(Boolean).join(', ')}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.header}>
        <p className={styles.eyebrow}>Testimonials</p>
        <AnimatedHeading elementType="h2" id="testimonials-heading" className={styles.title}>
          What Our Clients Say
        </AnimatedHeading>
      </div>

      <div className={styles.marqueeContainer}>
        {/* Track 1 */}
        <div className={styles.track}>
          {baseItems.map((item, index) => renderCard(item, index, 't1'))}
        </div>
        {/* Track 2 (Clone for seamless infinite marquee loop) */}
        <div className={styles.track} aria-hidden="true">
          {baseItems.map((item, index) => renderCard(item, index, 't2'))}
        </div>
      </div>
    </section>
  );
}
