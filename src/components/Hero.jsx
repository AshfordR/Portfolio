import { PROFILE } from '../data/portfolioData';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.container}`}>
        <div className={styles.metaBar}>
          <span className="mono-label">
            <span className={styles.dot} aria-hidden="true" />
            {PROFILE.role}
          </span>
          <span className="mono-label">
            {PROFILE.company} · {PROFILE.startPeriod}
          </span>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.introCol}>
            <h1 id="hero-heading" className={styles.headline}>
              Building <em className={styles.italicAccent}>production-ready</em> AI systems.
            </h1>

            <p className={styles.lead}>
              I’m <strong>{PROFILE.name}</strong>, a {PROFILE.role} building production-ready AI
              applications with Python, LangGraph, LLMs, RAG, and FastAPI. I focus on enterprise
              AI systems, multi-agent orchestration, and intelligent information retrieval.
            </p>

            <div className={styles.actions}>
              <a href="#projects" className={styles.primaryBtn}>
                <span>Explore projects</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#contact" className={`editorial-link ${styles.secondaryLink}`}>
                <span>Contact</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={`editorial-link ${styles.secondaryLink}`}
              >
                <span>View CV</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PROFILE.resume}
                download="Ashford_Rebelo_CV.pdf"
                className={`editorial-link ${styles.secondaryLink}`}
              >
                <span>Download CV</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className={styles.channels} aria-label="External profiles">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <span className={styles.sep} aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <span className={styles.sep} aria-hidden="true">
                /
              </span>
              <a href={`mailto:${PROFILE.email}`} className={`editorial-link ${styles.emailLink}`}>
                {PROFILE.email}
              </a>
            </div>
          </div>

          <aside className={styles.profileCol} aria-label="Profile index and engineering summary">
            <img className={styles.profilePhoto} src={PROFILE.photo} alt={PROFILE.name} />
            <div className={styles.ledgerHeader}>
              <span className="mono-label">Profile Index</span>
              <span className="mono-label">{PROFILE.experienceDuration}</span>
            </div>
            <dl className={styles.ledger}>
              {PROFILE.specLedger.map((row) => (
                <div key={row.label} className={styles.ledgerRow}>
                  <dt className={styles.ledgerKey}>{row.label}</dt>
                  <dd className={styles.ledgerVal}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
