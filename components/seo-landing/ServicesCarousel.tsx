'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './ServicesCarousel.module.css';

const services = [
  {
    label: 'Luxury Residential Architecture',
    title: 'Custom homes designed for how you live',
    description: 'Bespoke residential designs that transcend traditional builds, focusing on precision-crafted spaces rooted in proportion and material honesty.',
    image: '/images/projects/DSC07329.jpg',
    link: '/luxury-architecture-mumbai'
  },
  {
    label: 'Villa & Farmhouse Design',
    title: 'Commanding the landscape they sit in',
    description: 'Large-format homes that harmonize with their surroundings, creating a sense of permanence and architectural depth.',
    image: '/images/projects/House 38.jpg',
    link: '/villa-architect-mumbai'
  },
  {
    label: 'Turnkey Interior Design',
    title: 'Architecture and interiors under one roof',
    description: 'A singular vision from envelope to furniture. Our integrated team ensures full accountability and uncompromising quality across every detail.',
    image: '/images/projects/Copy of TGP04029-HDR-1.jpg',
    link: '/turnkey-interior-design-mumbai'
  },
  {
    label: 'Developer & Large-Scale Projects',
    title: 'Design-led architecture for developers',
    description: 'Strategic, high-impact design that adds tangible value to large-scale developments, designed to resonate before the first brochure is even printed.',
    image: '/images/projects/House 6.jpg',
    link: '/architect-for-developers-india'
  },
  {
    label: 'Commercial Architecture',
    title: 'Spaces that position your brand',
    description: 'Offices, hospitality, and retail environments designed to communicate your brand narrative through spatial experience and material precision.',
    image: '/images/projects/TONY _ GUY AGRA (20).jpg',
    link: '/commercial-architecture-mumbai'
  },
  {
    label: 'Luxury Home Renovation',
    title: 'Reimagining homes for modern life',
    description: 'Transforming existing structures into contemporary masterpieces while respecting the architectural heritage and the life you have grown into.',
    image: '/images/projects/House 39.jpg',
    link: '/luxury-renovation-architect-mumbai'
  }
];

export default function ServicesCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % services.length);
  const prev = () => setCurrent((prev) => (prev - 1 + services.length) % services.length);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>What We Do</p>
          <AnimatedHeading elementType="h2" className={styles.title}>
            Our Practice Areas
          </AnimatedHeading>
        </div>

        <div className={styles.carousel}>
          {/* Image Column */}
          <div className={styles.imageCol}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={styles.imageWrapper}
              >
                <Image
                  src={services[current].image}
                  alt={services[current].label}
                  fill
                  className={styles.image}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                  style={{ objectFit: 'cover' }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content Column */}
          <div className={styles.contentCol}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className={styles.serviceLabel}>{services[current].label}</p>
                <h3 className={styles.serviceTitle}>{services[current].title}</h3>
                <p className={styles.serviceDescription}>{services[current].description}</p>
                
                <Link href="/projects?view=all" className={styles.serviceLink}>
                  Explore Service
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className={styles.controls}>
              <button onClick={prev} className={styles.navBtn} aria-label="Previous service">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M15.8333 10H4.16667M4.16667 10L9.16667 15M4.16667 10L9.16667 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={next} className={styles.navBtn} aria-label="Next service">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4.16667 10H15.8333M15.8333 10L10.8333 5M15.8333 10L10.8333 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            
            <div className={styles.pagination}>
              <span>0{current + 1}</span> / 0{services.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
