import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import PostFooter from '../components/PostFooter';
import ProfileNav from '../components/ProfileNav';
import styles from '../components/Post.module.css';
import profile from '../components/Profile.module.css';

export default function Custom404() {
  return (
    <Layout wide>
      <Head>
        <title>404: Page Not Found | Sean Becker</title>
      </Head>
      <div className={profile.shell}>
        <ProfileNav />
        <main className={styles.post}>
          <p className={profile.name}>404</p>
          <h1 className={styles.title}>Page Not Found</h1>
          <div className={profile.actions}>
            <Link href="/" className={profile.button}>
              Back to Home
            </Link>
            <Link href="/search" className={profile.plainLink}>
              Search posts
            </Link>
          </div>
        </main>
        <PostFooter />
      </div>
    </Layout>
  );
}
