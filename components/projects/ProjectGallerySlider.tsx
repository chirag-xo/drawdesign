'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import styles from './ProjectGallerySlider.module.css';

interface ProjectGallerySliderProps {
  images: string[];
  projectTitle: string;
}

export default function ProjectGallerySlider({
  images = [],
  projectTitle,
}: ProjectGallerySliderProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = images.length;

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (total <= 1 || isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      setDirection(dir);
      setCurrent((prev) => {
        const next = prev + dir;
        if (next < 0) return total - 1;
        if (next >= total) return 0;
        return next;
      });
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 600);
    },
    [total]
  );

  const handlePrev = useCallback(() => navigate(-1), [navigate]);
  const handleNext = useCallback(() => navigate(1), [navigate]);

  // Keyboard navigation
  useEffect(() => {
    if (total <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePrev, handleNext, total]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartXRef.current = null;
  };

  // Preload adjacent images into the browser cache so slide transitions are instant
  useEffect(() => {
    if (total <= 1) return;
    const indicesToPreload = [
      (current + 1) % total,
      (current + 2) % total,
      (current + 3) % total,
      (current - 1 + total) % total,
      (current - 2 + total) % total,
    ];
    indicesToPreload.forEach((idx) => {
      const src = images[idx];
      if (src && typeof window !== 'undefined') {
        const preloadImg = new window.Image();
        preloadImg.src = src;
      }
    });
  }, [current, images, total]);

  if (total === 0) return null;

  const currentImage = images[current];

  // Subtle, restrained transition (opacity + slight x slide, no dramatic zoom or bounce)
  const variants: Variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 30 : -30,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.55,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -30 : 30,
      transition: {
        duration: 0.45,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section className={styles.gallerySection} aria-label="Project Gallery">
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.eyebrow}>Project Gallery</p>
      </div>

      {/* Main Unified Gallery Container with Outer Whitespace Navigation */}
      <div className={styles.stageWrapper}>
        {/* Left Arrow in Whitespace */}
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className={`${styles.navButton} ${styles.prevButton}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {/* Fixed Stage (70–75vh, White/Transparent background, Stable dimensions) */}
        <div
          className={styles.stage}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className={styles.imageContainer}
            >
              <Image
                src={currentImage}
                alt={`${projectTitle} — photograph ${current + 1} of ${total}`}
                fill
                priority
                loading="eager"
                unoptimized={Boolean(currentImage && currentImage.includes("res.cloudinary.com"))}
                quality={85}
                sizes="(max-width: 768px) 100vw, (max-width: 1400px) 90vw, 1400px"
                className={styles.containedImage}
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrow in Whitespace */}
        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className={`${styles.navButton} ${styles.nextButton}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>

      {/* Footer Controls: Minimal Counter & Mobile Controls */}
      {total > 1 && (
        <div className={styles.footer}>
          <div className={styles.mobileNavRow}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className={styles.mobileNavButton}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <span className={styles.counter}>
              {String(current + 1).padStart(2, '0')}&nbsp;&nbsp;/&nbsp;&nbsp;{String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className={styles.mobileNavButton}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
