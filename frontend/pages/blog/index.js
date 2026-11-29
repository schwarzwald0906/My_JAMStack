import Meta from 'components/templates/meta'
import PostList from 'components/blog/postList'
import { BLOG_DESC, BLOG_LEAD } from 'lib/blogConfig'
import { getBlogPageProps } from 'lib/blog'

export default function Blog({ posts, page, totalPages, categories }) {
  return (
    <>
      <Meta pageTitle="ブログ一覧" pageDesc={BLOG_DESC} />
      <PostList
        categories={categories}
        title="ブログ"
        lead={BLOG_LEAD}
        posts={posts}
        page={page}
        totalPages={totalPages}
      />
    </>
  )
}

export async function getStaticProps() {
  return getBlogPageProps(1)
}
