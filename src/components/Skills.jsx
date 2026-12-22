import { SKILLS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Skills.module.css';

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="band-stone" aria-labelledby="skills-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader
          index={SKILLS.index}
          label={SKILLS.label}
          heading={<span id="skills-heading">{SKILLS.heading}</span>}
        />

        <div className={styles.matrix}>
          {SKILLS.groups.map((group) => (
            <div key={group.index} className={styles.row}>
              <div className={styles.categoryCol}>
                <span className={styles.index} aria-hidden="true">
                  {group.index}
                </span>
                <h3 className={styles.title}>{group.title}</h3>
              </div>
              <p className={styles.items}>{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
