import React from 'react';
import dynamic from 'next/dynamic';
import AnimatedHeading from '../animations/AnimatedHeading';
import RevealStagger from '../animations/RevealStagger';
import styles from './StudioMapSection.module.css';
import { MAP_CONFIG } from '@/lib/map-config';

// Dynamic import with ssr: false is mandatory for Leaflet to work in Next.js
const StudioMap = dynamic(() => import('./StudioMap'), {
  ssr: false,
  loading: () => <div className={styles.mapSkeleton} aria-hidden="true" />,
});

export default function StudioMapSection() {
  return (
    <section id="showroom-location" className={styles.section} aria-label="Studio Location">
      <div className={styles.header}>
        <RevealStagger>
          <AnimatedHeading elementType="h2" className={styles.title}>
            Visit Our Showroom
          </AnimatedHeading>
          <p className={styles.description}>
            Experience the studio in person. Our space reflects our philosophy—calm, precisely structured, and material-focused.
          </p>
        </RevealStagger>
      </div>

      <RevealStagger delay={0.2}>
        <div className={styles.mapWrapper}>
          <StudioMap />
        </div>

        <div className={styles.metadataStrip}>
          <span className={styles.coords}>
            {Math.abs(MAP_CONFIG.lat).toFixed(4)}°{MAP_CONFIG.lat >= 0 ? 'N' : 'S'}{' '}
            {Math.abs(MAP_CONFIG.lng).toFixed(4)}°{MAP_CONFIG.lng >= 0 ? 'E' : 'W'}
          </span>
          <a
            href={MAP_CONFIG.studio.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapsLink}
          >
            Open in Maps ↗
          </a>
        </div>
      </RevealStagger>
    </section>
  );
}
