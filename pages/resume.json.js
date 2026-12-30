import resume from '../utils/resume.json';

export default function ResumeData() {
  return null;
}

export function getServerSideProps({ res }) {
  const section = (title) =>
    resume.sections.find((s) => s.title === title).entries;
  const profiles = resume.links
    .filter((l) => /^https:\/\/(github|www\.linkedin)\.com/.test(l.url))
    .map((l) => ({
      network: l.url.includes('github.com') ? 'GitHub' : 'LinkedIn',
      username: l.url.split('/').filter(Boolean).pop(),
      url: l.url,
    }));
  const data = {
    basics: {
      name: resume.name,
      label: resume.headline,
      url: 'https://seanbecker.me/',
      email: resume.links.find((l) => l.url.startsWith('mailto:')).label,
      summary: section('Professional Summary')[0].description,
      location: { city: 'Chicago', region: 'Illinois', countryCode: 'US' },
      profiles,
    },
    work: section('Work Experience').map((entry) => {
      const [name, position] = entry.title.split(' | ');
      const [startDate, endDate] = entry.dates.split(' - ');
      return {
        name,
        position,
        startDate,
        ...(endDate === 'Present' ? {} : { endDate }),
        highlights: entry.bullets,
      };
    }),
    projects: section('Selected Projects').map((entry) => ({
      name: entry.title,
      summary: entry.description,
      url: entry.url,
    })),
    skills: [
      {
        name: 'Software engineering',
        keywords: section('Skills')[0]
          .description.replace(/\.$/, '')
          .split(', '),
      },
    ],
    education: [
      {
        institution: 'Purdue University',
        studyType: 'B.S.',
        area: 'Computer Science; Minor in Business Management',
        endDate: '2019',
      },
    ],
  };
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(JSON.stringify(data, null, 2));
  return { props: {} };
}
