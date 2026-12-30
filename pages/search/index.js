import Link from 'next/link';
import { getPosts } from '../../utils/mdx-utils';

import Card from '../../components/Card';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import Layout, { GradientBackground } from '../../components/Layout';
import { getGlobalData } from '../../utils/global-data';
import Search from '../../components/Search';
import SEO from '../../components/SEO';

export default function SearchPage({ posts, globalData }) {
  return (
    <Layout>
      <SEO
        title="Search | Sean Becker"
        description="Search technical writing"
        url="/search"
        noIndex
      />
      <Header name={globalData.name} />
      <main className="w-full">
        <h1 className="text-3xl lg:text-5xl text-center mb-12">
          {globalData.blogTitle}
        </h1>
        <Search posts={posts} />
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
  const posts = getPosts();
  const globalData = getGlobalData();

  return { props: { posts, globalData } };
}
