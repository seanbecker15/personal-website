import { getPosts, makeSlug } from '../utils/mdx-utils';
import { siteUrl } from '../utils/identity';

export default function Sitemap() {
  return null;
}

export function getServerSideProps({ res }) {
  const urls = [
    '/',
    '/resume',
    ...getPosts().map(
      (post) => `/blog/${encodeURIComponent(makeSlug(post.filePath))}`,
    ),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((path) => `<url><loc>${siteUrl}${path}</loc></url>`).join('') +
    '</urlset>';
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.end(xml);
  return { props: {} };
}
