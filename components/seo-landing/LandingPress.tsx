'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './LandingPress.module.css';

const pressItems = [
  {
    publication: 'Architectural Digest',
    date: 'March 2024',
    title: 'Redefining Luxury: The Gurgaon Villa that breathes',
    link: '#'
  },
  {
    publication: 'Elle Decor',
    date: 'Jan 2024',
    title: 'Minimalism at scale in this 10,000 sq ft home',
    link: '#'
  },
  {
    publication: 'Vogue Living',
    date: 'Nov 2023',
    title: "The New Indian Aesthetic: Bhanu Kharbanda's Vision",
    link: '#'
  },
  {
    publication: 'DesignBoom',
    date: 'Oct 2023',
    title: 'A monolithic approach to residential architecture',
    link: '#'
  }
];

interface PressItem {
  publication: string;
  date: string;
  title: string;
  link: string;
}

export default function LandingPress({
  items = pressItems,
}: {
  items?: PressItem[];
}) {
  const displayItems = items.length > 0 ? items : pressItems;
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Press &amp; Recognition</p>
          <AnimatedHeading elementType="h2" className={styles.title}>
            Featured In
          </AnimatedHeading>
        </div>

        <div className={styles.list}>
          {displayItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={item.link} className={styles.row}>
                <div className={styles.meta}>
                  {item.publication} &mdash; {item.date}
                </div>
                <div className={styles.articleTitle}>
                  {item.title}
                </div>
                <div className={styles.arrow}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
