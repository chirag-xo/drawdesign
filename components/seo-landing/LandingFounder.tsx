'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './LandingFounder.module.css';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }
};

export default function LandingFounder() {
  return (
    <section className={styles.section}>
      {/* ── Bio Band ── */}
      <div className={styles.bioBand}>
        {/* Photo */}
        <motion.div
          className={styles.photoCol}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.photoInner}>
            <Image
              src="/images/projects/DSC07091.jpg"
              alt="Bhanu Kharbanda — Co-Founder & Principal Architect, DRAW Studio"
              fill
              sizes="(max-width: 1024px) 90vw, 38vw"
              style={{ objectFit: 'cover', objectPosition: 'top center' }}
              priority
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          className={styles.textCol}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.p variants={itemVariants} className={styles.eyebrow}>
            Meet the Founder
          </motion.p>

          <div style={{ marginBottom: '8px' }}>
            <AnimatedHeading elementType="h2" className={styles.name}>
              Bhanu Kharbanda
            </AnimatedHeading>
            <motion.p variants={itemVariants} className={styles.role}>
              Co-Founder &amp; Principal Architect
            </motion.p>
          </div>

          <motion.p variants={itemVariants} className={styles.bio}>
            Bhanu Kharbanda co-founded Draw Design with a conviction that luxury architecture should serve life, not impress it. With over 15 years designing large residences, villas, and commercial projects across NCR and India, he leads every project with the same discipline: listen first, design second.
          </motion.p>

          <motion.blockquote variants={itemVariants} className={styles.tagline}>
            &ldquo;Architecture is not about objects. It&rsquo;s about the silence between them.&rdquo;
          </motion.blockquote>

          <motion.div variants={itemVariants} className={styles.credBadges}>
            <span className={styles.badge}>B.Arch</span>
            <span className={styles.badge}>15+ Years Practice</span>
            <span className={styles.badge}>200+ Projects</span>
            <span className={styles.badge}>Gurgaon · NCR · Pan-India</span>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
