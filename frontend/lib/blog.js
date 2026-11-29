// ビルド時（getStaticProps）だけで使う処理。ブラウザ側の部品からは import しない
import { convert } from 'html-to-text'
import { getPlaiceholder } from 'plaiceholder'
import { eyecatchLocal } from 'lib/constants'
import { getAllCategories, getAllPosts, getAllSlugs } from 'lib/api'
import { POSTS_PER_PAGE } from 'lib/blogConfig'

const EXCERPT_LENGTH = 80

// 本文 HTML から、一覧に出す抜粋（先頭 80 字ほど）を作る
export function makeExcerpt(html = '') {
  const text = convert(html, {
    wordwrap: false,
    selectors: [
      { selector: 'a', options: { ignoreHref: true } },
      { selector: 'img', format: 'skip' },
      { selector: 'iframe', format: 'skip' },
      { selector: 'h1', options: { uppercase: false } },
      { selector: 'h2', options: { uppercase: false } },
      { selector: 'h3', options: { uppercase: false } },
      { selector: 'h4', options: { uppercase: false } },
    ],
  })
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > EXCERPT_LENGTH
    ? `${text.slice(0, EXCERPT_LENGTH)}…`
    : text
}

async function withBlur(eyecatch) {
  const image = { ...(eyecatch ?? eyecatchLocal) }
  const { base64 } = await getPlaiceholder(image.url)
  image.blurDataURL = base64
  return image
}

// 一覧のカードに渡す形にそろえる（本文は抜粋だけにして props を軽くする）
export async function toPostSummary(post) {
  const category = Array.isArray(post.categories)
    ? post.categories[0]
    : post.categories
  return {
    title: post.title,
    slug: post.slug,
    publishDate: post.publishDate ?? null,
    category: category ? { name: category.name, slug: category.slug } : null,
    excerpt: makeExcerpt(post.content),
    eyecatch: await withBlur(post.eyecatch),
  }
}

export function toPostSummaries(posts = []) {
  return Promise.all(posts.map(toPostSummary))
}

// 記事本文の見出し（id 付きの h2・h3）から目次を作る
export function makeToc(html = '') {
  const toc = []
  const re = /<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g
  let m
  while ((m = re.exec(html)) !== null) {
    const text = convert(m[3], { wordwrap: false }).trim()
    if (text) toc.push({ level: Number(m[1]), id: m[2], text })
  }
  return toc
}

// 記事の書き出し（最初の h2 より前）と、それ以降に分ける。目次は間に置く
export function splitIntro(html = '') {
  const i = html.search(/<h2[\s>]/)
  if (i <= 0) return ['', html]
  return [html.slice(0, i), html.slice(i)]
}

// 本文にすでに手書きの目次がある記事は、自動の目次を出さない
export function hasManualToc(html = '') {
  return /目次/.test(convert(html.slice(0, 3000), { wordwrap: false }))
}

// 1 ページ目（/blog）と 2 ページ目以降（/blog/page/[page]）で共通
export async function getBlogPageProps(page) {
  const all = await getAllPosts()
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE))
  if (page < 1 || page > totalPages) return { notFound: true }
  const start = (page - 1) * POSTS_PER_PAGE
  const posts = await toPostSummaries(all.slice(start, start + POSTS_PER_PAGE))
  // 1 ページ目は一覧そのものが新着なので、サイドバーの新着記事は 2 ページ目から
  const recentPosts =
    page === 1 ? [] : await getRecentPosts(posts.map((p) => p.slug))
  const categories = await getCategoryLinks()
  return { props: { posts, page, totalPages, recentPosts, categories } }
}

// サイドバーの「新着記事」（いま一覧に出ている記事は除く）
export async function getRecentPosts(excludeSlugs = [], limit = 3) {
  const all = await getAllSlugs()
  return all
    .filter(({ slug }) => !excludeSlugs.includes(slug))
    .slice(0, limit)
    .map(({ slug, title, eyecatch }) => ({
      slug,
      title,
      eyecatch: eyecatch ? { url: eyecatch.url } : null,
    }))
}

// 一覧の絞り込みとサイドバーに出すカテゴリー（microCMS の大カテゴリーすべて）
export async function getCategoryLinks() {
  const categories = (await getAllCategories()) ?? []
  return categories.map(({ slug, name }) => ({ slug, name }))
}
