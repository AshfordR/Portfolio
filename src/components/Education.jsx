import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Education.module.css';

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="band-paper" aria-labelledby="education-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader index={EDUCATION.index} label={EDUCATION.label} />

        <div className={styles.layout}>
          <div className={styles.periodCol}>
            <p className="mono-label">{EDUCATION.period}</p>
          </div>

          <div className={styles.degreeCol}>
            <h2 id="education-heading" className={styles.degree}>
              {EDUCATION.degree}
              <span className={styles.field}>{' '}in {EDUCATION.field}</span>
            </h2>
            <p className={styles.institution}>{EDUCATION.institution}</p>
          </div>

          <div className={styles.scoreCol} aria-label={`CGPA ${EDUCATION.cgpa} out of ${EDUCATION.scale}`}>
            <span className={styles.score}>{EDUCATION.cgpa}</span>
            <span className={styles.scale}>/ {EDUCATION.scale} CGPA</span>
          </div>
        </div>

        <div className={styles.hobbies}>
          <h3 className={styles.hobbiesTitle}>Hobbies</h3>
          <ul className={styles.hobbyList}>
            {EDUCATION.hobbies.map((hobby) => (
              <li key={hobby.name} className={styles.hobby}>
                <span className={styles.hobbyName}>{hobby.name}</span>
                {hobby.note && <span className={styles.hobbyNote}>{hobby.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
