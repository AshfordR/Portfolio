import { useState } from 'react';
import { CONTACT, PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Contact.module.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useReveal();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="band-paper" aria-labelledby="contact-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader index={CONTACT.index} label={CONTACT.label} />

        <div className={styles.layout}>
          <div className={styles.ctaCol}>
            <h2 id="contact-heading" className={styles.heading}>
              {CONTACT.heading}
            </h2>
            <p className={styles.subcopy}>{CONTACT.subcopy}</p>

            <div className={styles.emailBlock}>
              <a href={`mailto:${PROFILE.email}`} className={styles.emailLink}>
                <span>{PROFILE.email}</span>
                <span className={styles.emailArrow} aria-hidden="true">
                  ↗
                </span>
              </a>

              <button
                type="button"
                className={styles.copyBtn}
                onClick={handleCopy}
                aria-live="polite"
              >
                {copied ? 'Copied to clipboard' : 'Copy email'}
              </button>
            </div>
          </div>

          <div className={styles.directoryCol}>
            <div className={styles.dirRow}>
              <span className={styles.dirKey}>CV</span>
              <div className={styles.cvLinks}>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`editorial-link ${styles.dirVal}`}
                >
                  View <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={PROFILE.resume}
                  download="Ashford_Rebelo_CV.pdf"
                  className={`editorial-link ${styles.dirVal}`}
                >
                  Download <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className={styles.dirRow}>
              <span className={styles.dirKey}>Phone</span>
              <a href={PROFILE.phoneHref} className={`editorial-link ${styles.dirVal}`}>
                {PROFILE.phone}
              </a>
            </div>

            <div className={styles.dirRow}>
              <span className={styles.dirKey}>GitHub</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`editorial-link ${styles.dirVal}`}
              >
                {PROFILE.githubHandle} <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className={styles.dirRow}>
              <span className={styles.dirKey}>LinkedIn</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`editorial-link ${styles.dirVal}`}
              >
                LinkedIn Profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
