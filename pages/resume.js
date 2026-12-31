import Link from 'next/link';
import Layout from '../components/Layout';
import ProfileNav from '../components/ProfileNav';
import styles from '../components/Profile.module.css';
import SEO from '../components/SEO';
import resume from '../utils/resume.json';
import { person, siteUrl } from '../utils/identity';

export default function ResumePage() {
  return (
    <Layout wide>
      <SEO
        title="Sean Becker | Software Engineer Resume"
        description="Resume of Sean Becker, a Chicago software engineer: senior engineer at Fubo, creator of Tiny Log MCP, previously at Clarity Partners, Purdue graduate."
        url="/resume"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${siteUrl}/resume`,
          mainEntity: person,
        }}
      />
      <main className={styles.shell}>
        <ProfileNav />
        <article className={styles.resume}>
          <h1 className={styles.resumeName}>{resume.name}</h1>
          <p className={styles.resumeHeadline}>{resume.headline}</p>
          <p className={styles.resumeTagline}>
            {resume.tagline} | {resume.location}
          </p>
          <div className={styles.contact}>
            {resume.links.map((link) => (
              <a key={link.url} href={link.url}>
                {link.label}
              </a>
            ))}
          </div>
          <a href="/docs/resume.pdf" className={styles.button}>
            Download PDF
          </a>
          <Link
            href="/resume.json"
            prefetch={false}
            download="Sean-Becker-Resume.json"
            className={styles.plainLink}
            style={{ marginLeft: 16 }}
          >
            Machine-readable resume (JSON)
          </Link>
          <div className="mt-8">
            {resume.sections.map((section) => (
              <section key={section.title} className={styles.resumeSection}>
                <h2>{section.title}</h2>
                {section.entries.map((entry, i) => (
                  <div key={entry.title || i} className={styles.resumeEntry}>
                    {entry.title && <h3>{entry.title}</h3>}
                    {entry.dates && (
                      <p className={styles.resumeDate}>{entry.dates}</p>
                    )}
                    {entry.description && <p>{entry.description}</p>}
                    {entry.bullets && (
                      <ul>
                        {entry.bullets.map((text) => (
                          <li key={text}>{text}</li>
                        ))}
                      </ul>
                    )}
                    {entry.url && <a href={entry.url}>{entry.linkLabel}</a>}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
    </Layout>
  );
}
