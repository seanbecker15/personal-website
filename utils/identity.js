import resume from './resume.json';

export const siteUrl = 'https://seanbecker.me';
export const personId = `${siteUrl}/#person`;
export const aboutUrl = `${siteUrl}/blog/about-me`;
export const siteDescription =
  'Sean Becker is a software engineer in Chicago building tools that let AI agents work autonomously, collaborate and verify their own work.';
export const person = {
  '@type': 'Person',
  '@id': personId,
  name: resume.name,
  alternateName: 'seanbecker15',
  url: `${siteUrl}/`,
  jobTitle: resume.headline,
  description: siteDescription,
  sameAs: [
    'https://github.com/seanbecker15',
    'https://www.linkedin.com/in/seanmbecker',
    'https://x.com/TheSeanBecker',
    'https://www.npmjs.com/~seanbecker15',
    'https://bsky.app/profile/seanbecker.me',
    'https://theorg.com/org/fubotv/person/sean-becker',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Fubo',
    url: 'https://www.fubo.tv/',
  },
  homeLocation: { '@type': 'City', name: 'Chicago, Illinois' },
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
      description: siteDescription,
      publisher: { '@id': personId },
    },
  ],
};
export function postSchema(slug, frontMatter) {
  const url = `${siteUrl}/blog/${slug}`;
  const date = new Date(frontMatter.date);
  const modified = new Date(frontMatter.updated || frontMatter.date);
  if (slug === 'about-me') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      dateCreated: date.toISOString(),
      dateModified: modified.toISOString(),
      mainEntity: person,
    };
  }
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
      // Google asks for a page that identifies the author and has ProfilePage
      // markup, which is the About page.
      url: aboutUrl,
    },
    ...(Number.isNaN(date.valueOf())
      ? {}
      : { datePublished: date.toISOString() }),
    ...(Number.isNaN(modified.valueOf())
      ? {}
      : { dateModified: modified.toISOString() }),
  };
}
