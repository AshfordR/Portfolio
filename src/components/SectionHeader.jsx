import styles from './SectionHeader.module.css';

export default function SectionHeader({ index, label, heading, subcopy, aside }) {
  const hasBody = Boolean(heading || subcopy);

  return (
    <div className={`${styles.header} ${!hasBody && !aside ? styles.compact : ''}`}>
      <div className={styles.indexCol}>
        <span className={styles.index}>{index}</span>
        <span className="mono-label">{label}</span>
      </div>
      {hasBody && (
        <div className={styles.titleCol}>
          {heading && <h2 className={styles.heading}>{heading}</h2>}
          {subcopy && <p className={styles.subcopy}>{subcopy}</p>}
        </div>
      )}
      {aside && <div className={styles.asideCol}>{aside}</div>}
    </div>
  );
}
