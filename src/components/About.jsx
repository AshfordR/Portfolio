import { ABOUT } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './About.module.css';

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="band-paper" aria-labelledby="about-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader index={ABOUT.index} label={ABOUT.label} />

        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <h2 id="about-heading" className={styles.statement}>
              {ABOUT.heading}
            </h2>
            <p className={styles.marginalNote}>{ABOUT.note}</p>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.prose}>
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className={styles.factStrip}>
              {ABOUT.facts.map((fact) => (
                <div key={fact.caption} className={styles.fact}>
                  <strong className={styles.figure}>{fact.figure}</strong>
                  <span className={styles.caption}>{fact.caption}</span>
                  <span className={styles.sub}>{fact.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
