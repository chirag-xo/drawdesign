'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import RevealStagger from '@/components/animations/RevealStagger';
import ContactFormOnly from './ContactFormOnly';
import styles from './SeoHero.module.css';

// Project images from /public — auto-rotating gallery
const heroImages = [
  { src: '/images/projects/DSC07329.jpg', alt: 'DRAW Studio — luxury interior design Mumbai' },
  { src: '/images/projects/DSC07091.jpg', alt: 'Contemporary residential architecture by DRAW Studio' },
  { src: '/images/projects/House 38.jpg', alt: 'Premium home interior design — DRAW Studio' },
  { src: '/images/projects/TGP03823-HDR-1.jpg', alt: 'Architectural space by DRAW Studio' },
  { src: '/images/projects/Malani Marble (40).jpg', alt: 'Material-focused interior by DRAW Studio' },
  { src: '/images/projects/DSC07337.jpg', alt: 'Curated interior design — DRAW Studio Mumbai' },
];

const INTERVAL_MS = 4000; // 4 seconds between transitions

export default function SeoHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setPrevIdx(activeIdx);
        setActiveIdx((i) => (i + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 700); // match CSS transition duration
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeIdx]);

  return (
    <section className={styles.hero} aria-label="Interior design studio hero">
      {/* ── Image Panel — 55% ── */}
      <div className={styles.imagePanel}>
        {/* Image stack: current + previous for crossfade */}
        {heroImages.map((img, i) => (
          <div
            key={img.src}
            className={`${styles.imageSlide} ${i === activeIdx
                ? isTransitioning
                  ? styles.slideEntering
                  : styles.slideActive
                : i === prevIdx
                  ? styles.slideLeaving
                  : styles.slideHidden
              }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 55vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        ))}

        {/* Gradient overlay for text legibility */}
        <div className={styles.imageGradient} />

        {/* Overlay text — H1 for SEO */}
        <div className={styles.imageOverlayText}>
          <RevealStagger>
            <p className={styles.eyebrow}>Design Research Workshop</p>
            <h1 className={styles.overlayHeading}>
              Start Your<br />
              <span className="font-serif-accent italic">Design Journey</span>
            </h1>
          </RevealStagger>
        </div>

        {/* Slide indicators */}
        <div className={styles.indicators} aria-hidden="true">
          {heroImages.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === activeIdx ? styles.dotActive : ''}`}
              onClick={() => setActiveIdx(i)}
              tabIndex={-1}
            />
          ))}
        </div>
      </div>

      {/* ── Form Panel — 45% ── */}
      <div className={styles.formPanel}>
        <div className={styles.formInner}>
          <ContactFormOnly />
        </div>
      </div>
    </section>
  );
}
