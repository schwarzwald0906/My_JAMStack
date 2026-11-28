import Meta from 'components/templates/meta'
import { categoryDesc } from 'lib/blogConfig'
import PostList from 'components/blog/postList'
import { getAllCategories, getAllPostsByCategory } from 'lib/api'
import { getRecentPosts, toPostSummaries } from 'lib/blog'

export default function Category({ name, slug, posts, recentPosts }) {
  return (
    <>
      <Meta pageTitle={`${name}の記事`} pageDesc={categoryDesc(name)} />
      <PostList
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
  return { props: { name: cat.name, slug: cat.slug, posts, recentPosts } }
}
