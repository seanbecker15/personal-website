import { getGlobalData } from '../../utils/global-data';
import {
  getNextPostBySlug,
  getPostBySlug,
  getPreviousPostBySlug,
  postFilePaths,
} from '../../utils/mdx-utils';

import { MDXRemote } from 'next-mdx-remote';
import Head from 'next/head';
import Link from 'next/link';
import CustomLink from '../../components/CustomLink';
import Layout from '../../components/Layout';
import PostFooter from '../../components/PostFooter';
import ProfileNav from '../../components/ProfileNav';
import ProjectList from '../../components/ProjectList';
import SEO from '../../components/SEO';
import styles from '../../components/Post.module.css';
import profile from '../../components/Profile.module.css';
import { postSchema } from '../../utils/identity';

// Custom components/renderers to pass to MDX.
// Since the MDX files aren't loaded by webpack, they have no knowledge of how
// to handle import statements. Instead, you must include components in scope
// here.
const components = {
  a: CustomLink,
  // It also works with dynamically-imported components, which is especially
  // useful for conditionally loading components for certain routes.
  // See the notes in README.md for more details.
  Head,
  ProjectList,
};

export default function PostPage({
  source,
  frontMatter,
  prevPost,
  nextPost,
  globalData,
  slug,
}) {
  let dateString = null;
  if (frontMatter.updated) {
    dateString = `Updated on ${frontMatter.updated}`;
  } else if (frontMatter.date) {
    dateString = `Published on ${frontMatter.date}`;
  }

  return (
    <Layout wide>
      <SEO
        title={
          frontMatter.seoTitle || `${frontMatter.title} - ${globalData.name}`
        }
        ogImageTitle={frontMatter.title}
        description={frontMatter.description}
        image={frontMatter.image}
        url={`/blog/${slug}`}
        structuredData={postSchema(slug, frontMatter)}
        noIndex={Boolean(frontMatter.hidden)}
      />
      <div className={profile.shell}>
        <ProfileNav />
        <main className={styles.post}>
          <article>
            <header>
              <h1 className={styles.title}>{frontMatter.title}</h1>
              {frontMatter.description && (
                <p className={styles.description}>{frontMatter.description}</p>
              )}
              {dateString && (
                <p className={styles.date}>
                  {!frontMatter.hidden && slug !== 'about-me' && (
                    <>
                      By <Link href="/blog/about-me">{globalData.name}</Link>
                      {' • '}
                    </>
                  )}
                  {dateString}
                  {frontMatter.timeToRead &&
                    ` • ${frontMatter.timeToRead} min read`}
                </p>
              )}
            </header>
            <div className={`prose ${styles.body}`}>
              <MDXRemote {...source} components={components} />
            </div>
          </article>
          {(prevPost.slug || nextPost.slug) && (
            <nav className={styles.more} aria-label="More posts">
              {prevPost.slug && (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className={styles.moreLink}
                >
                  <span className={styles.moreLabel}>Previous</span>
                  <span className={styles.moreTitle}>{prevPost.title}</span>
                </Link>
              )}
              {nextPost.slug && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className={`${styles.moreLink} ${styles.next}`}
                >
                  <span className={styles.moreLabel}>Next</span>
                  <span className={styles.moreTitle}>{nextPost.title}</span>
                </Link>
              )}
            </nav>
          )}
        </main>
        <PostFooter />
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params }) => {
  const globalData = getGlobalData();
  const { mdxSource, data } = await getPostBySlug(params.slug);
  const prevPost = getPreviousPostBySlug(params.slug);
  const nextPost = getNextPostBySlug(params.slug);

  return {
    props: {
      globalData,
      source: mdxSource,
      frontMatter: data,
      slug: params.slug,
      prevPost,
      nextPost,
    },
  };
};

export const getStaticPaths = async () => {
  const paths = postFilePaths
    // Remove file extensions for page paths
    .map((path) => path.replace(/\.mdx?$/, ''))
    // Map the path into the static paths object required by Next.js
    .map((slug) => ({ params: { slug } }));

  return {
    paths,
    fallback: false,
  };
};
