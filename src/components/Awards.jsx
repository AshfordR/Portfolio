import { AWARDS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Awards.module.css';

export default function Awards() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="awards" className="band-stone" aria-labelledby="awards-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader
          index={AWARDS.index}
          label={AWARDS.label}
          heading={<span id="awards-heading">{AWARDS.heading}</span>}
        />

        <div className={styles.list}>
          {AWARDS.items.map((award) => (
            <article key={award.index} className={styles.citation}>
              <div className={styles.indexCol}>
                <span className={styles.index}>{award.index}</span>
                {award.date && <span className={styles.date}>{award.date}</span>}
              </div>

              <div className={styles.contentCol}>
                <h3 className={styles.title}>{award.title}</h3>
                <p className={styles.org}>{award.organization}</p>
                <p className={styles.description}>{award.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
