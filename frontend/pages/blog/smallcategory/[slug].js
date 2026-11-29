import Meta from 'components/templates/meta'
import { categoryDesc } from 'lib/blogConfig'
import PostList from 'components/blog/postList'
import { getAllPostsBySmallCategory, getAllSmallCategories } from 'lib/api'
import { getCategoryLinks, getRecentPosts, toPostSummaries } from 'lib/blog'

export default function SmallCategory({
  name,
  posts,
  recentPosts,
  categories,
}) {
  return (
    <>
      <Meta pageTitle={`${name}の記事`} pageDesc={categoryDesc(name)} />
      <PostList
        categories={categories}
        title={name}
        posts={posts}
        recentPosts={recentPosts}
      />
    </>
  )
}

export async function getStaticPaths() {
  const allCats = await getAllSmallCategories()
  return {
    paths: allCats.map(({ slug }) => `/blog/smallcategory/${slug}`),
    fallback: false,
  }
}

export async function getStaticProps(context) {
  const catSlug = context.params.slug
  const allCats = await getAllSmallCategories()
  const cat = allCats.find(({ slug }) => slug === catSlug)
  const posts = await toPostSummaries(await getAllPostsBySmallCategory(cat.id))
  const recentPosts = await getRecentPosts(posts.map((p) => p.slug))
  const categories = await getCategoryLinks()
  return { props: { name: cat.name, posts, recentPosts, categories } }
}
