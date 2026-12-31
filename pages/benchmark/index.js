import Head from 'next/head';
import Header from '../../components/Header';
import Layout from '../../components/Layout';
import { getGlobalData } from '../../utils/global-data';
import MemoryImpactDemo from '../../components/MemoryImpactDemo';

export default function Benchmark({ globalData }) {
  return (
    <Layout>
      <Head>
        <title>{`Memory Impact Demo | ${globalData.name}`}</title>
      </Head>
      <Header name={globalData.name} />
      <MemoryImpactDemo />
    </Layout>
  );
}

export function getStaticProps() {
  const globalData = getGlobalData();

  return { props: { globalData } };
}
