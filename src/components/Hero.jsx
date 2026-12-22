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

        <div className={styles.headlineBlock}>
          <h1 id="hero-heading" className={styles.headline}>
            Engineering AI systems built for{' '}
            <em className={styles.italicAccent}>production,</em> not just demos.
          </h1>
        </div>

        <div className={styles.lowerGrid}>
          <div className={styles.introCol}>
            <p className={styles.lead}>
              I’m <strong>{PROFILE.name}</strong> — a Generative AI Engineer with{' '}
              {PROFILE.experienceDuration} of experience shipping enterprise LLM,
              multi-agent LangGraph, RAG, and Apache Solr search applications on
              reliable Python and FastAPI backends.
            </p>

            <div className={styles.actions}>
              <a href="#projects" className={styles.primaryBtn}>
                <span>Explore selected work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className={`editorial-link ${styles.secondaryLink}`}>
                <span>Email directly</span>
                <span aria-hidden="true">→</span>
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
              <a href={`mailto:${PROFILE.email}`} className="editorial-link">
                {PROFILE.email}
              </a>
            </div>
          </div>

          <aside className={styles.ledgerCol} aria-label="Engineering summary">
            <div className={styles.ledgerHeader}>
              <img className={styles.profilePhoto} src={PROFILE.photo} alt={PROFILE.name} />
              <div className={styles.ledgerMeta}>
                <span className="mono-label">Profile Index</span>
                <span className="mono-label">{PROFILE.experienceDuration}</span>
              </div>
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
