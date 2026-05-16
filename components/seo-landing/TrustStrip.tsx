import { studioStats } from '@/data/stats';
import styles from './TrustStrip.module.css';

// Duplicate items enough times to ensure seamless loop at any viewport width
const items = [...studioStats, ...studioStats, ...studioStats, ...studioStats];

export default function TrustStrip() {
  return (
    <section className={styles.strip} aria-label="Studio metrics">
      <div className={styles.track} aria-hidden="true">
        {items.map((stat, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.value}>
              {stat.value}
              <span className={styles.suffix}>{stat.suffix}</span>
            </span>
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.sep} aria-hidden="true">·</span>
          </div>
        ))}
      </div>

      {/* Duplicate track for seamless infinite scroll */}
      <div className={styles.track} aria-hidden="true">
        {items.map((stat, i) => (
          <div key={`b-${i}`} className={styles.item}>
            <span className={styles.value}>
              {stat.value}
              <span className={styles.suffix}>{stat.suffix}</span>
            </span>
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.sep} aria-hidden="true">·</span>
          </div>
        ))}
      </div>
    </section>
  );
}
