import resume from './resume.json';

export const siteUrl = 'https://seanbecker.me';
export const personId = `${siteUrl}/#person`;
export const person = {
  '@type': 'Person',
  '@id': personId,
  name: resume.name,
  url: `${siteUrl}/`,
  jobTitle: resume.headline,
  description: resume.description,
  sameAs: [
    'https://github.com/seanbecker15',
    'https://www.linkedin.com/in/seanmbecker',
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Purdue University' },
};
export const website = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: 'Sean Becker',
      description: resume.description,
      publisher: { '@id': personId },
    },
  ],
};
export function postSchema(slug, frontMatter) {
  const url = `${siteUrl}/blog/${slug}`;
  if (slug === 'about-me') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      mainEntity: person,
    };
  }
  const date = new Date(frontMatter.date);
  const modified = new Date(frontMatter.updated || frontMatter.date);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: frontMatter.title,
    description: frontMatter.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Person',
      '@id': personId,
      name: resume.name,
      url: `${siteUrl}/`,
    },
    ...(Number.isNaN(date.valueOf())
      ? {}
      : { datePublished: date.toISOString() }),
    ...(Number.isNaN(modified.valueOf())
      ? {}
      : { dateModified: modified.toISOString() }),
  };
}
