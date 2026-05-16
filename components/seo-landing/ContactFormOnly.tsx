'use client';

/**
 * ContactFormOnly — form body only, no header, no image column.
 * Shares ContactApp.module.css exactly so all styling is identical.
 * This component is used by the SEO landing page hero.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from '../contact/ContactApp.module.css';

const areaRanges = ['250-400', '400-600', '600-1000', '1000-5000', '5000+'];
const propertyTypes = ['Commercial', 'Apartments', 'House', 'Institutional', 'Architecture'];

/* ── Floating Label Input ── */
const FloatingInput = ({
  label,
  type = 'text',
  isTextarea = false,
}: {
  label: string;
  type?: string;
  isTextarea?: boolean;
}) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const isActive = focused || hasValue;

  const baseProps = {
    onFocus: () => setFocused(true),
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFocused(false);
      setHasValue(e.target.value.length > 0);
    },
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setHasValue(e.target.value.length > 0);
    },
    className: styles.input,
  };

  return (
    <div className={styles.floatWrap}>
      <span
        className={`${styles.floatLabel} ${
          isActive ? styles.floatLabelActive : styles.floatLabelInactive
        } ${focused ? styles.floatLabelFocused : ''}`}
      >
        {label}
      </span>
      {isTextarea ? (
        <textarea rows={1} {...baseProps} />
      ) : (
        <input type={type} {...baseProps} />
      )}
      <div className={styles.lineBase} />
      <div className={styles.lineActive} style={{ width: focused ? '100%' : '0%' }} />
    </div>
  );
};

/* Stagger helper for form fields */
const fieldVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: 'easeOut' as const },
  }),
};

/* ── Custom Dropdown ── */
const PropertyDropdown = ({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (val: string) => void;
  label: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const hasValue = value.length > 0;

  return (
    <div className={styles.dropdownWrapper} ref={containerRef}>
      <span
        className={`${styles.floatLabel} ${
          isOpen || hasValue ? styles.floatLabelActive : styles.floatLabelInactive
        } ${isOpen ? styles.floatLabelFocused : ''}`}
      >
        {label}
      </span>
      <button
        type="button"
        className={styles.dropdownTrigger}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={styles.dropdownValue}>{value}</span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.dropdownArrow}
        >
          <path d="m6 9 6 6 6-6" />
        </motion.svg>
      </button>
      <div className={styles.lineBase} />
      <div className={styles.lineActive} style={{ width: isOpen ? '100%' : '0%' }} />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={styles.dropdownMenu}
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                className={`${styles.dropdownItem} ${value === option ? styles.dropdownItemActive : ''}`}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ── ContactFormOnly ── */
export default function ContactFormOnly() {
  const [formType, setFormType] = useState<'message' | 'callback'>('message');
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTabSwitch = useCallback(
    (type: 'message' | 'callback') => {
      if (type === formType || isAnimating) return;
      setIsAnimating(true);
      setFormType(type);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [formType, isAnimating],
  );

  const handleFileAdd = () => fileInputRef.current?.click();
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
  };
  const removeFile = (index: number) => setFiles((prev) => prev.filter((_, i) => i !== index));

  return (
    <div>
      {/* Tab switch */}
      <div className={styles.tabs}>
        <button
          onClick={() => handleTabSwitch('message')}
          className={`${styles.tab} ${formType === 'message' ? styles.tabActive : ''}`}
        >
          Send A Message
        </button>
        <button
          onClick={() => handleTabSwitch('callback')}
          className={`${styles.tab} ${formType === 'callback' ? styles.tabActive : ''}`}
        >
          Request a Call Back
        </button>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className={styles.formBody}>
        <AnimatePresence mode="wait">
          {formType === 'message' ? (
            <motion.div
              key="message"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, x: 30, transition: { duration: 0.3 } }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}
            >
              <motion.div custom={0} variants={fieldVariants} className={styles.fieldRow}>
                <FloatingInput label="Full Name" />
                <FloatingInput label="Phone" type="tel" />
              </motion.div>
              <motion.div custom={1} variants={fieldVariants} className={styles.fieldRow}>
                <FloatingInput label="Your City" />
                <FloatingInput label="Email" type="email" />
              </motion.div>
              <motion.div custom={2} variants={fieldVariants} className={styles.fieldRow}>
                <PropertyDropdown
                  label="Property Type"
                  options={propertyTypes}
                  value={selectedProperty}
                  onChange={setSelectedProperty}
                />
              </motion.div>
              <motion.div custom={3} variants={fieldVariants}>
                <FloatingInput label="Your Message" isTextarea />
              </motion.div>

              <motion.div custom={4} variants={fieldVariants} className={styles.areaSection}>
                <p className={styles.sectionTitle}>
                  Area (m<sup>2</sup>)
                </p>
                <div className={styles.areaGrid}>
                  {areaRanges.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setSelectedArea(range)}
                      className={`${styles.areaBtn} ${selectedArea === range ? styles.areaBtnActive : ''}`}
                    >
                      <div className={styles.areaCircle}>
                        <div className={styles.areaCircleInner} />
                      </div>
                      <span className={styles.areaLabel}>{range}</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div custom={5} variants={fieldVariants} className={styles.formFooter}>
                <div>
                  <button type="button" onClick={handleFileAdd} className={styles.uploadBtn}>
                    <div className={styles.uploadIcon}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                    </div>
                    <div className={styles.uploadText}>
                      <p className={styles.uploadTitle}>Add File</p>
                      <p className={styles.uploadDesc}>file size max 40MB</p>
                    </div>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  {files.length > 0 && (
                    <div className={styles.filesList}>
                      {files.map((file, i) => (
                        <span key={i} className={styles.fileChip}>
                          {file.name}
                          <button type="button" onClick={() => removeFile(i)}>&times;</button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button type="submit" className={styles.submitBtn}>Send Request</button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="callback"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, x: -30, transition: { duration: 0.3 } }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}
            >
              <motion.div custom={0} variants={fieldVariants} className={styles.fieldRow}>
                <FloatingInput label="Full Name" />
                <FloatingInput label="Email Address" type="email" />
              </motion.div>
              <motion.div custom={1} variants={fieldVariants} className={styles.fieldRow}>
                <FloatingInput label="Phone Number" type="tel" />
              </motion.div>
              <motion.label custom={2} variants={fieldVariants} className={styles.checkWrap}>
                <input type="checkbox" required />
                <span>I agree to the terms and conditions</span>
              </motion.label>
              <motion.div custom={3} variants={fieldVariants} style={{ marginTop: '24px' }}>
                <button type="submit" className={styles.submitBtn}>Request Callback</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
