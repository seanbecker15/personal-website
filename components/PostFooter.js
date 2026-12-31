import Link from 'next/link';
import profile from './Profile.module.css';
import styles from './Post.module.css';

const setTheme = (theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('theme', theme);
};

export default function PostFooter() {
  return (
    <footer className={`${profile.footer} ${styles.footer}`}>
      <p>
        Sean Becker <span aria-hidden="true">/</span> Software Engineer{' '}
        <span aria-hidden="true">/</span>{' '}
        <Link href="/blog/about-me">About</Link>
      </p>
      <div className={styles.footerTools}>
        <Link href="/search">Search posts</Link>
        <button type="button" onClick={() => setTheme('light')}>
          Light mode
        </button>
        <button type="button" onClick={() => setTheme('dark')}>
          Dark mode
        </button>
      </div>
    </footer>
  );
}
