import Layout from '../../components/Layout';
import PostFooter from '../../components/PostFooter';
import ProfileNav from '../../components/ProfileNav';
import Search from '../../components/Search';
import SEO from '../../components/SEO';
import styles from '../../components/Post.module.css';
import profile from '../../components/Profile.module.css';
import { getGlobalData } from '../../utils/global-data';
import { getPosts } from '../../utils/mdx-utils';

export default function SearchPage({ posts, globalData }) {
  return (
    <Layout wide>
      <SEO
        title="Search | Sean Becker"
        description="Search technical writing"
        url="/search"
        noIndex
      />
      <div className={profile.shell}>
        <ProfileNav />
        <main className={styles.post}>
          <h1 className={styles.title}>{globalData.blogTitle}</h1>
          <Search posts={posts} />
        </main>
        <PostFooter />
      </div>
    </Layout>
  );
}

export function getStaticProps() {
  const posts = getPosts();
  const globalData = getGlobalData();

  return { props: { posts, globalData } };
}
