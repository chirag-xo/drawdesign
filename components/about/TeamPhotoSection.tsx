'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './TeamPhotoSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function TeamPhotoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!maskRef.current || !imageRef.current) return;

    // Initial states for the mask reveal and image scale
    gsap.set(maskRef.current, { yPercent: 100 });
    gsap.set(imageRef.current, { scale: 1.3 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%", // Trigger when section is 15% into the viewport
        toggleActions: "play none none none"
      }
    });

    // Reveal mask upward while scaling image down to normal size
    tl.to(maskRef.current, {
      yPercent: 0,
      duration: 1.4,
      ease: "power4.out"
    }).to(imageRef.current, {
      scale: 1,
      duration: 2,
      ease: "power3.out"
    }, "-=1.4");

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>The Studio</p>
          <AnimatedHeading elementType="h2" className={styles.title}>
            A Collective Vision
          </AnimatedHeading>
        </div>
        
        <div className={styles.imageWrapper}>
          <div ref={maskRef} className={styles.imageMask}>
            <Image
              ref={imageRef}
              // Using a high-quality placeholder for the team photo until the client provides the actual one
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2850"
              alt="Draw Studio Team Group Photo"
              fill
              sizes="100vw"
              className={styles.actualImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
