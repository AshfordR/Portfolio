import { PROFILE } from '../data/portfolioData';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {PROFILE.name}
        </p>

        <p className={styles.meta}>
          {PROFILE.role} · Built with React &amp; Vite
        </p>

        <a href="#top" className={`editorial-link ${styles.backTop}`}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
