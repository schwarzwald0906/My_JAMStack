import Meta from 'components/templates/meta'
import PostList from 'components/blog/postList'
import { getAllPosts } from 'lib/api'
import { BLOG_DESC, BLOG_LEAD, POSTS_PER_PAGE } from 'lib/blogConfig'
import { getBlogPageProps } from 'lib/blog'

export default function BlogPage({
  posts,
  page,
  totalPages,
  recentPosts,
  categories,
}) {
  return (
    <>
      <Meta pageTitle={`ブログ一覧（${page}ページ目）`} pageDesc={BLOG_DESC} />
      <PostList
        categories={categories}
        title="ブログ"
        lead={BLOG_LEAD}
        posts={posts}
        page={page}
        totalPages={totalPages}
        recentPosts={recentPosts}
      />
    </>
  )
}

export async function getStaticPaths() {
  const all = await getAllPosts()
  const totalPages = Math.ceil(all.length / POSTS_PER_PAGE)
  // 1 ページ目は /blog なので 2 ページ目から作る
  const paths = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    params: { page: String(i + 2) },
  }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  return getBlogPageProps(Number(params.page))
}
