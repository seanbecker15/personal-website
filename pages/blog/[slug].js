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
import ArrowIcon from '../../components/ArrowIcon';
import CustomLink from '../../components/CustomLink';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import Layout, { GradientBackground } from '../../components/Layout';
import ProjectList from '../../components/ProjectList';
import SEO from '../../components/SEO';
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

const disabled = (slug) => {
  let classes = '';
  if (!slug) {
    classes += 'opacity-30 pointer-events-none';
  }
  return classes;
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
    <Layout>
      <SEO
        title={`${frontMatter.title} - ${globalData.name}`}
        ogImageTitle={frontMatter.title}
        description={frontMatter.description}
        image={frontMatter.image}
        url={`/blog/${slug}`}
        structuredData={postSchema(slug, frontMatter)}
        noIndex={Boolean(frontMatter.hidden)}
      />
      <Header name={globalData.name} />
      <article className="px-6 md:px-0 w-full">
        <header>
          <h1 className="text-3xl md:text-5xl dark:text-white text-center mb-6">
            {frontMatter.title}
          </h1>
          {frontMatter.description && (
            <p className="text-xl mb-4 text-center">
              {frontMatter.description}
            </p>
          )}
          {dateString && (
            <p className="text-gray-500 dark:text-white text-sm mb-12 text-center">
              {dateString}{' '}
              {frontMatter.timeToRead &&
                ` • ${frontMatter.timeToRead} min read`}
            </p>
          )}
        </header>
        <main>
          <article className="prose dark:prose-dark mx-auto">
            <MDXRemote {...source} components={components} />
          </article>
        </main>
        <div className="grid md:grid-cols-2 lg:-mx-24 mt-12">
          {prevPost && (
            <Link
              href={`/blog/${prevPost.slug}`}
              className={`py-8 px-10 text-center md:text-right first:rounded-t-lg md:first:rounded-tr-none md:first:rounded-l-lg last:rounded-r-lg first last:rounded-b-lg backdrop-blur-lg bg-white dark:bg-black dark:bg-opacity-30 bg-opacity-10 hover:bg-opacity-20 dark:hover:bg-opacity-50 transition border border-gray-800 dark:border-white border-opacity-10 dark:border-opacity-10 last:border-t md:border-r-0 md:last:border-r md:last:rounded-r-none flex flex-col ${disabled(
                prevPost.slug,
              )}`}
            >
              <p className="uppercase text-gray-500 mb-4 dark:text-white dark:opacity-60">
                Previous
              </p>
              <h4 className="text-2xl text-gray-700 mb-6 dark:text-white">
                {prevPost.title}
              </h4>
              <ArrowIcon className="transform rotate-180 mx-auto md:mr-0 mt-auto" />
            </Link>
          )}
          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className={`py-8 px-10 text-center md:text-left md:first:rounded-t-lg last:rounded-b-lg first:rounded-l-lg md:last:rounded-bl-none md:last:rounded-r-lg backdrop-blur-lg bg-white dark:bg-black dark:bg-opacity-30 bg-opacity-10 hover:bg-opacity-20 dark:hover:bg-opacity-50 transition border border-gray-800 dark:border-white border-opacity-10 dark:border-opacity-10 border-t-0 first:border-t first:rounded-t-lg md:border-t border-b-0 last:border-b flex flex-col ${disabled(
                nextPost.slug,
              )}`}
            >
              <p className="uppercase text-gray-500 mb-4 dark:text-white dark:opacity-60">
                Next
              </p>
              <h4 className="text-2xl text-gray-700 mb-6 dark:text-white">
                {nextPost.title}
              </h4>
              <ArrowIcon className="mt-auto mx-auto md:ml-0" />
            </Link>
          )}
        </div>
      </article>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="absolute -top-32 opacity-30 dark:opacity-50"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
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
