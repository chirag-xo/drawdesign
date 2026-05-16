'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './SeoFooterCTA.module.css';

export default function SeoFooterCTA() {
  return (
    <div className={styles.ctaBand}>
      {/* Full-width background image */}
      <div className={styles.backgroundImage}>
        <Image
          src="/images/projects/TGP03936-HDR-1.jpg"
          alt="DRAW Studio interior space"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
      </div>

      {/* White overlay to reduce intensity */}
      <div className={styles.overlay} />

      <div className={styles.ctaInner}>
        <p className={styles.ctaEyebrow}>Let&apos;s work together</p>
        <AnimatedHeading elementType="h2" className={styles.ctaHeadline}>
          Every great space begins<br />
          with <span className="font-serif-accent italic">a conversation</span>.
        </AnimatedHeading>
        <Link href="/contact" className={styles.ctaButton}>
          Start a Project
        </Link>
      </div>
    </div>
  );
}
