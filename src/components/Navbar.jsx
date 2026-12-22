import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import styles from './Navbar.module.css';

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      data-menu-open={menuOpen}
    >
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} aria-label="Ashford Rebelo — Home">
          <span className={styles.monogram} aria-hidden="true">
            {PROFILE.shortMark}
          </span>
          <span className={styles.brandName}>{PROFILE.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className={styles.navIndex} aria-hidden="true">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={styles.menuLabel}>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className={styles.menuLines} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className={styles.mobileDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className={styles.mobileNav} aria-label="Mobile primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className={styles.mobileIndex}>{item.index}</span>
                  <span>{item.label}</span>
                  <span className={styles.mobileArrow} aria-hidden="true">
                    →
                  </span>
                </a>
              );
            })}
          </nav>

          <div className={styles.mobileMeta}>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <div className={styles.mobileSocials}>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
