import Link from 'next/link';
import Head from 'next/head';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import ProfileNav from '../components/ProfileNav';
import styles from '../components/Profile.module.css';
import resume from '../utils/resume.json';
import { siteDescription, website } from '../utils/identity';
import { generateRssFeed, getPosts } from '../utils/mdx-utils';

export default function Index({ posts }) {
  const selected = resume.sections.find((s) => s.title === 'Selected Projects');
  return (
    <Layout wide>
      <Head>
        <meta
          name="google-site-verification"
          content="nvZRCDUztTgeHVl4b_558BpAtp7S_c00oltBuHrX5BI"
        />
      </Head>
      <SEO
        title="Sean Becker | Software Engineer Building Tools for AI Agents"
        description={siteDescription}
        structuredData={website}
      />
      <main className={styles.shell}>
        <ProfileNav />
        <section className={styles.hero}>
          <div>
            <h1 className={styles.name}>Sean Becker, Software Engineer</h1>
            <h2 className={styles.heroTitle}>{resume.hero}</h2>
            <p className={styles.lede}>
              I&apos;m Sean Becker, a software engineer in Chicago. I build
              tools and infrastructure that let AI agents work autonomously,
              collaborate and verify their own work. I also build production
              software at scale: at Fubo, I led the move to a smart TV playback
              core that serves about 300,000 concurrent viewers.
            </p>
            <div className={styles.actions}>
              <Link href="/resume" className={styles.button}>
                View experience
              </Link>
              <a
                href="https://github.com/seanbecker15"
                className={styles.plainLink}
              >
                Explore GitHub
              </a>
            </div>
          </div>
          <aside
            className={styles.signal}
            aria-label="How Tiny Log MCP gives coding agents live application context"
          >
            <p className={styles.signalName}>Tiny Log MCP</p>
            <div className={styles.signalStep}>
              <span className={styles.signalMark} />
              Application logs
            </div>
            <div className={styles.signalConnector} />
            <div className={styles.signalStep}>
              <span className={styles.signalMark} />
              Live, filtered context
            </div>
            <div className={styles.signalConnector} />
            <div className={styles.signalStep}>
              <span className={styles.signalMark} />
              Coding agent
            </div>
            <p className={styles.signalHint}>
              Lets coding agents read your app&apos;s logs while it runs. Open
              source, with a live log viewer and zero dependencies.
            </p>
          </aside>
        </section>
        <section
          className={styles.proof}
          aria-label="Production engineering experience"
        >
          <div>
            <span className={styles.proofNumber}>~300K</span>
            <p className={styles.proofCopy}>
              Concurrent viewers served by a shared playback architecture at
              Fubo.
            </p>
          </div>
          <div>
            <span className={styles.proofNumber}>12K+</span>
            <p className={styles.proofCopy}>
              Officers and staff using records management tooling built at
              Clarity Partners.
            </p>
          </div>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Selected work</h2>
          {selected.entries.map((entry) => (
            <article className={styles.work} key={entry.title}>
              <div>
                <h3 className={styles.workTitle}>{entry.title}</h3>
                <p className={styles.workDesc}>{entry.description}</p>
              </div>
              {entry.url ? (
                <a className={styles.workLink} href={entry.url}>
                  View project
                </a>
              ) : (
                <span className={styles.workLink}>{entry.status}</span>
              )}
            </article>
          ))}
          <article className={styles.work}>
            <div>
              <h3 className={styles.workTitle}>Production engineering</h3>
              <p className={styles.workDesc}>
                Technical leadership, cross-platform architecture, observability
                and reliability across large-scale products.
              </p>
            </div>
            <Link className={styles.workLink} href="/resume">
              Professional experience
            </Link>
          </article>
        </section>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Writing</h2>
          {posts
            .filter(
              (post) =>
                ![
                  'about-me.mdx',
                  'professional-experience.mdx',
                  'past-projects.mdx',
                ].includes(post.filePath),
            )
            .map((post) => (
              <article key={post.filePath} className={styles.work}>
                <div>
                  <h3 className={styles.workTitle}>
                    <Link
                      href={`/blog/${post.filePath.replace(/\.mdx?$/, '')}`}
                    >
                      {post.data.title}
                    </Link>
                  </h3>
                  <p className={styles.workDesc}>{post.data.description}</p>
                </div>
                <Link
                  className={styles.workLink}
                  href={`/blog/${post.filePath.replace(/\.mdx?$/, '')}`}
                >
                  Read
                </Link>
              </article>
            ))}
        </section>
        <footer className={styles.footer}>
          Sean Becker <span aria-hidden="true">/</span> Software Engineer{' '}
          <span aria-hidden="true">/</span>{' '}
          <Link href="/blog/about-me">About Sean Becker</Link>{' '}
          <span aria-hidden="true">/</span>{' '}
          <a href="https://www.linkedin.com/in/seanmbecker" rel="me">
            LinkedIn
          </a>
        </footer>
      </main>
    </Layout>
  );
}

export function getStaticProps() {
  generateRssFeed();
  // Only what the list shows. Post bodies would triple the size of the page.
  const posts = getPosts().map(({ filePath, data }) => ({
    filePath,
    data: { title: data.title, description: data.description },
  }));
  return { props: { posts } };
}
