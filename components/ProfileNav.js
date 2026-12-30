import Link from 'next/link';
import styles from './Profile.module.css';

export default function ProfileNav() {
  return (
    <nav className={styles.nav} aria-label="Primary navigation">
      <Link href="/" className={styles.navName}>
        Sean Becker
      </Link>
      <div className={styles.navLinks}>
        <Link href="/blog/about-me">About</Link>
        <Link href="/resume">Resume</Link>
        <a href="https://github.com/seanbecker15">GitHub</a>
      </div>
    </nav>
  );
}
