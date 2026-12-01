'use client';

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedHeading from "../animations/AnimatedHeading";
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';
import type { FAQ } from '@/types/faq';
import styles from "./FaqSection.module.css";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Internal Plus icon component
const Plus = ({ className, strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

interface FaqItemProps {
  question: string;
  answer: BlocksContent;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItem = ({ question, answer, isOpen, onToggle }: FaqItemProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen, answer]);

  return (
    <div
      className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
      onClick={onToggle}
    >
      <button type="button" className={styles.trigger}>
        <span className={styles.triggerText}>
          {question}
        </span>
        <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
          <Plus className={styles.svgIcon} />
        </span>
      </button>

      <div
        className={styles.content}
        style={{ height: `${height}px` }}
      >
        <div ref={contentRef} className={styles.contentInner}>
          <div className={`${styles.answer} ${isOpen ? styles.answerVisible : styles.answerHidden}`}>
            <BlocksRenderer content={answer} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface FaqSectionProps {
  faqs: FAQ[];
}

export default function FaqSection({ faqs }: FaqSectionProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!faqs || faqs.length === 0) return;

    const items = listRef.current?.querySelectorAll("[data-faq-item]");
    if (!items) return;

    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 85%",
        },
      }
    );
  }, [faqs]);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className={styles.section}>
      {isMounted && (
        <div className={styles.backgroundWrap}>
          <img 
            src="/sketches/v1.jpeg" 
            alt="" 
            className={styles.backgroundImage}
          />
        </div>
      )}
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* LEFT — Heading */}
          <div className={styles.header}>
            <p className={styles.eyebrow}>FAQ</p>
            <AnimatedHeading 
              elementType="h2"
              className={styles.title}
            >
              Have <span className="font-serif-accent italic">Questions?</span>
            </AnimatedHeading>
            <p className={styles.subtitle}>
              Everything you need to know about our process, pricing, and
              partnership. Can't find what you're looking for? Reach out anytime.
            </p>
          </div>

          {/* RIGHT — Accordion */}
          <div ref={listRef} className={styles.list}>
            {faqs.map((faq, i) => (
              <div key={faq.id} data-faq-item className={styles.listItem} style={{ opacity: 0 }}>
                <FaqItem
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
