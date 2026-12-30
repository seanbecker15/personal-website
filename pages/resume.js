import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import resume from '../utils/resume.json';
import { getGlobalData } from '../utils/global-data';
import { person, siteUrl } from '../utils/identity';

export default function ResumePage({ globalData }) {
  return (
    <Layout>
      <SEO
        title="Sean Becker | Resume"
        description={resume.description}
        url="/resume"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${siteUrl}/resume`,
          mainEntity: person,
        }}
      />
      <Header name={globalData.name} />
      <main className="w-full px-6 max-w-2xl mx-auto pb-10">
        <h1 className="text-4xl font-semibold mb-2">{resume.name}</h1>
        <p className="text-xl mb-4">{resume.headline}</p>
        <p className="flex flex-wrap gap-4 mb-8">
          <a href="/docs/resume.pdf" className="underline">
            Download PDF
          </a>
          <a href="https://github.com/seanbecker15" className="underline">
            GitHub
          </a>
          <Link href="/" className="underline">
            Home
          </Link>
        </p>
        {resume.sections.map((section) => (
          <section
            key={section.title}
            className="border-t border-gray-400 pt-5 mb-7"
          >
            <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
            {section.entries.map((entry, i) => (
              <div key={entry.title || i} className="mb-4">
                {entry.title && (
                  <h3 className="font-semibold">{entry.title}</h3>
                )}
                {entry.description && (
                  <p className="leading-relaxed">{entry.description}</p>
                )}
                {entry.url && (
                  <a className="underline break-words" href={entry.url}>
                    {entry.linkLabel}
                  </a>
                )}
              </div>
            ))}
          </section>
        ))}
      </main>
      <Footer copyrightText={globalData.footerText} />
    </Layout>
  );
}
export function getStaticProps() {
  return { props: { globalData: getGlobalData() } };
}
