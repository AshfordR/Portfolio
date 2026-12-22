import { EXPERIENCE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Experience.module.css';

export default function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="experience" className="band-stone" aria-labelledby="experience-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader
          index={EXPERIENCE.index}
          label={EXPERIENCE.label}
          heading={<span id="experience-heading">{EXPERIENCE.heading}</span>}
        />

        <div className={styles.timeline}>
          {EXPERIENCE.entries.map((entry) => (
            <article key={entry.id} className={styles.entry}>
              <div className={styles.metaCol}>
                <p className={styles.period}>{entry.period}</p>
                <p className={styles.duration}>{entry.duration}</p>
                {entry.client && (
                  <p className={styles.clientBadge}>
                    <span className={styles.clientKey}>Client</span>
                    <span>{entry.client}</span>
                  </p>
                )}
              </div>

              <div className={styles.bodyCol}>
                <div className={styles.roleHeader}>
                  <h3 className={styles.company}>{entry.company}</h3>
                  <div className={styles.roleLine}>
                    <span className={styles.projectRole}>{entry.projectRole}</span>
                    {entry.officialDesignation && (
                      <>
                        <span className={styles.roleDivider} aria-hidden="true">
                          ·
                        </span>
                        <span className={styles.designation}>
                          Designation: {entry.officialDesignation}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <p className={styles.summary}>{entry.summary}</p>

                <ol className={styles.highlights}>
                  {entry.highlights.map((item, idx) => (
                    <li key={idx} className={styles.highlightItem}>
                      <span className={styles.highlightNum} aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>

                <p className={styles.stackLine}>
                  <span className={styles.stackLabel}>Focus & Stack — </span>
                  {entry.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
