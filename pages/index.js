import Link from 'next/link';

import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Layout, { GradientBackground } from '../components/Layout';
import ArrowIcon from '../components/ArrowIcon';
import { getGlobalData } from '../utils/global-data';
import SEO from '../components/SEO';
import resume from '../utils/resume.json';
import { website } from '../utils/identity';
import { generateRssFeed, getPosts } from '../utils/mdx-utils';

export default function Index({ posts, globalData }) {
  return (
    <Layout>
      <SEO
        title="Sean Becker | Software Engineer"
        description={resume.description}
        structuredData={website}
      />
      <Header name={globalData.name} />
      <main className="w-full">
        <section className="text-center px-6 mb-14">
          <h1 className="text-4xl lg:text-5xl font-semibold mb-3">
            Sean Becker
          </h1>
          <p className="text-xl mb-4">{resume.headline}</p>
          <p className="max-w-xl mx-auto text-lg opacity-80">
            {resume.description}
          </p>
          <nav
            aria-label="Profile links"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-6"
          >
            <Link href="/blog/about-me" className="underline">
              About
            </Link>
            <Link href="/resume" className="underline">
              Resume
            </Link>
            <a href="https://github.com/seanbecker15" className="underline">
              GitHub
            </a>
          </nav>
        </section>
        <h2 className="text-2xl lg:text-3xl text-center mb-8">
          {globalData.blogTitle}
        </h2>
        <ul className="w-full">
          {posts.map((post) => (
            <Card post={post} key={post.filePath} />
          ))}
        </ul>
      </main>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="fixed top-20 opacity-40 dark:opacity-60"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export function getStaticProps() {
  generateRssFeed();

  const posts = getPosts();
  const globalData = getGlobalData();

  return { props: { posts, globalData } };
}
