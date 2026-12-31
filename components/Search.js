import { useState } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import profile from './Profile.module.css';
import styles from './Post.module.css';

export default function Search({ posts }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const { value } = e.target;
    setQuery(value);
    const fuse = new Fuse(posts, {
      keys: ['data.title', 'data.description', 'content'],
      // Match anywhere in a post, not only near the start of each field.
      ignoreLocation: true,
      threshold: 0.2,
    });
    const results = fuse.search(value).map((result) => result.item);
    setResults(results);
  };

  const matches = query ? results : posts;
  return (
    <>
      <input
        type="search"
        className={styles.searchInput}
        placeholder="Search..."
        aria-label="Search posts"
        onChange={handleChange}
      />
      {matches.map((post) => {
        const href = `/blog/${post.filePath.replace(/\.mdx?$/, '')}`;
        return (
          <article key={post.filePath} className={profile.work}>
            <div>
              <h2 className={profile.workTitle}>
                <Link href={href}>{post.data.title}</Link>
              </h2>
              <p className={profile.workDesc}>{post.data.description}</p>
              {post.data.date && (
                <p className={styles.date}>{post.data.date}</p>
              )}
            </div>
            <Link className={profile.workLink} href={href}>
              Read
            </Link>
          </article>
        );
      })}
      {matches.length === 0 && (
        <p className={styles.description} role="status">
          No posts found.
        </p>
      )}
    </>
  );
}
