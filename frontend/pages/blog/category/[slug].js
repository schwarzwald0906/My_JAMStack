import Meta from 'components/templates/meta'
import { categoryDesc } from 'lib/blogConfig'
import PostList from 'components/blog/postList'
import { getAllCategories, getAllPostsByCategory } from 'lib/api'
import { getCategoryLinks, getRecentPosts, toPostSummaries } from 'lib/blog'

export default function Category({
  name,
  slug,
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
        currentCategory={slug}
      />
    </>
  )
}

export async function getStaticPaths() {
  const allCats = await getAllCategories()
  return {
    paths: allCats.map(({ slug }) => `/blog/category/${slug}`),
    fallback: false,
  }
}

export async function getStaticProps(context) {
  const catSlug = context.params.slug
  const allCats = await getAllCategories()
  const cat = allCats.find(({ slug }) => slug === catSlug)
  const posts = await toPostSummaries(await getAllPostsByCategory(cat.id))
  const recentPosts = await getRecentPosts(posts.map((p) => p.slug))
  const categories = await getCategoryLinks()
  return {
    props: { name: cat.name, slug: cat.slug, posts, recentPosts, categories },
  }
}
