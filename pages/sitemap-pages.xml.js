import { getPosts, makeSlug } from '../utils/mdx-utils';
import { siteUrl } from '../utils/identity';

// Google only trusts lastmod when it is accurate, so it comes from the dates on
// the post itself. Pages without one leave it out.
const lastModified = ({ updated, date }) => {
  const modified = new Date(updated || date);
  return Number.isNaN(modified.valueOf())
    ? null
    : modified.toISOString().slice(0, 10);
};

export default function Sitemap() {
  return null;
}

export function getServerSideProps({ res }) {
  const urls = [
    { path: '/' },
    { path: '/resume' },
    ...getPosts().map((post) => ({
      path: `/blog/${encodeURIComponent(makeSlug(post.filePath))}`,
      lastmod: lastModified(post.data),
    })),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map(
        ({ path, lastmod }) =>
          `<url><loc>${siteUrl}${path}</loc>${
            lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
          }</url>`,
      )
      .join('') +
    '</urlset>';
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.end(xml);
  return { props: {} };
}
