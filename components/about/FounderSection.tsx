'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedHeading from '@/components/animations/AnimatedHeading';
import styles from './FounderSection.module.css';

gsap.registerPlugin(ScrollTrigger);

// ... (founders data remains same)

interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string[];
  image: string;
  width: number;
  height: number;
  quote?: string;
  signature?: boolean;
}

const founders: Founder[] = [
  {
    id: '01',
    name: "Ar. Bhanu Kharbanda",
    role: "DESIGN DIRECTOR - FOUNDER",
    bio: [
      "For most of his design career, Bhanu Kharbanda has practiced at the intersection of the large projects and the small sustainable residences. He has succeeded in bringing a design sensibility characteristic of boutique firms to a broad portfolio of significant works.",
      "As a keen enthusiast, he has brought recognition through his extensive participation in prestigious workshops and collaborations. He has amassed a varied portfolio of national and international work encompassing, large architecturally significant projects and winning several competitions.",
      "His uncompromising desire to work on and execute projects that push convention has resulted in recognitions and extensive publication coverage of our projects."
    ],
    image: "https://res.cloudinary.com/ydqmmgu6/image/upload/v1791967154/Founder_Bhanu_Kharbanda_e0ec64f899.png",
    width: 1196,
    height: 1196,
  },
  {
    id: '02',
    name: "Ar. Saurabh Kathoria",
    role: "PRINCIPAL ARCHITECT, CO-FOUNDER",
    bio: [
      "His passion for advancing innovations in both design and care delivery is evidenced in our projects. His multidisciplinary abilities allow him to lead complex teams in the execution of projects from conceptual design through project completion. He has the ability to combine experimental design with a mature resolution of pragmatic requirements, along with a high degree of technical expertise.",
      "Beyond his technical prowess, Saurabh understands clients’ vision and tempers concept with a realistic sense of client needs and pragmatic details needed to execute the complexity of the design, not just to focus solely on design but also how to make design translate into a successful built project."
    ],
    image: "https://res.cloudinary.com/ydqmmgu6/image/upload/v1791967155/Founder_Saurabh_Kathoria_d81dd7c4a6.png",
    width: 1033,
    height: 906,
  }
];

const SignaturePlaceholder = () => (
  <svg width="140" height="50" viewBox="0 0 140 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.signatureSvg}>
    <path d="M10 35C25 30 45 40 65 25C85 10 110 20 130 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 20C35 15 45 30 70 20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
  </svg>
);

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    rowsRef.current.forEach((row) => {
      if (!row) return;

      const imageWrapper = row.querySelector(`.${styles.imageWrapper}`);
      const otherText = row.querySelectorAll(`.${styles.role}, .${styles.name}, .${styles.description}, .${styles.quote}, .${styles.signature}`);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });

      if (imageWrapper) {
        tl.from(imageWrapper, {
          y: 30,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 1.1,
          ease: "power3.out"
        });
      }

      if (otherText.length > 0) {
        tl.from(otherText, {
          y: 30,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.6");
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="leadership" className={styles.founderSection}>
      <div className={styles.container}>
        <div className={styles.headingBlock}>
          <span className={styles.sectionLabel}>Leadership</span>
          <AnimatedHeading className={styles.sectionHeading}>
            The Vision Behind the Studio
          </AnimatedHeading>
          <p className={styles.sectionDescription}>
            Guided by a commitment to architectural honesty and the belief that the best spaces are those that feel discovered rather than designed.
          </p>
        </div>

        {founders.map((founder, index) => (
          <div 
            key={founder.id} 
            ref={el => { rowsRef.current[index] = el; }}
            className={`${styles.founderRow} ${index % 2 !== 0 ? styles.reverseRow : ''}`}
          >
            {/* Image Block */}
            <div className={styles.imageBlock}>
              <div className={styles.imageWrapper}>
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={founder.width}
                  height={founder.height}
                  className={styles.actualImage}
                  priority={index === 0}
                />
              </div>
            </div>

            {/* Text Block */}
            <div className={styles.textBlock}>
              <div className={styles.textContent}>
                <p className={styles.role}>{founder.role}</p>
                <AnimatedHeading className={styles.name}>
                  {founder.name}
                </AnimatedHeading>
                <div className={styles.bioWrapper}>
                  {founder.bio.map((paragraph, pIdx) => (
                    <p key={pIdx} className={styles.description}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {founder.quote && (
                  <blockquote className={styles.quote}>
                    {founder.quote}
                  </blockquote>
                )}
                {founder.signature && (
                  <div className={styles.signature}>
                    <SignaturePlaceholder />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
