import Image from 'next/image'
import Link from 'next/link'
import styles from 'styles/blog.module.css'
import ui from 'styles/ui.module.css'
import PostBody from 'components/post-body'
import ConvertBody from 'components/templates/convertBody'
import ConvertDate from 'components/atom/convertDate'
import Meta from 'components/templates/meta'
import Sidebar from 'components/blog/sidebar'
import Toc from 'components/blog/toc'
import { getPostBySlug, getAllSlugs, getRelatedPosts } from 'lib/api'
import { eyecatchLocal, contact, siteMeta } from 'lib/constants'
import { blogPostingJsonLd, breadcrumbJsonLd } from 'lib/seo'
import { getPlaiceholder } from 'plaiceholder'
import { prevNextPost } from 'lib/prevNextPost'
import {
  getCategoryLinks,
  hasManualToc,
  makeExcerpt,
  makeToc,
  splitIntro,
} from 'lib/blog'

export default function Post({
  slug,
  title,
  description,
  publish,
  intro,
  body,
  toc,
  eyecatch,
  category,
  prevPost,
  nextPost,
  recentPosts,
  relatedPosts,
  categories,
}) {
  return (
    <>
      <Meta
        pageTitle={title}
        pageDesc={description}
        titleSuffix={siteMeta.siteName}
        ogType="article"
        ogImage={eyecatch}
        jsonLd={[
          blogPostingJsonLd(siteMeta, {
            path: `/blog/${slug}`,
            title,
            description,
            image: eyecatch.url,
            datePublished: publish,
          }),
          breadcrumbJsonLd(siteMeta.siteUrl, [
            { name: 'ホーム', path: '/' },
            { name: 'ブログ', path: '/blog' },
            ...(category
              ? [
                  {
                    name: category.name,
                    path: `/blog/category/${category.slug}`,
                  },
                ]
              : []),
            { name: title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <div className={ui.container}>
        <nav className={styles.breadcrumb} aria-label="パンくずリスト">
          <ol>
            <li>
              <Link href="/">ホーム</Link>
            </li>
            <li>
              <Link href="/blog">ブログ</Link>
            </li>
            {category && (
              <li>
                <Link href={`/blog/category/${category.slug}`}>
                  {category.name}
                </Link>
              </li>
            )}
          </ol>
        </nav>
      </div>

      <div className={styles.layout}>
        <article className={styles.article}>
          <header className={styles.articleHead}>
            {category && (
              <Link
                className={styles.badge}
                href={`/blog/category/${category.slug}`}
              >
                {category.name}
              </Link>
            )}
            <h1 className={styles.articleTitle}>{title}</h1>
            {publish && (
              <p className={styles.date}>
                公開日 <ConvertDate dateISO={publish} />
              </p>
            )}
          </header>

          <figure className={styles.eyecatch}>
            <Image
              key={eyecatch.url}
              src={eyecatch.url}
              alt=""
              width={eyecatch.width}
              height={eyecatch.height}
              sizes="(min-width: 1024px) 720px, 100vw"
              priority
              placeholder="blur"
              blurDataURL={eyecatch.blurDataURL}
            />
          </figure>

          <PostBody variant="article">
            {intro && <ConvertBody contentHTML={intro} />}
            <Toc items={toc} />
            <ConvertBody contentHTML={body} />
          </PostBody>

          <section className={styles.articleCta} aria-label="ご予約のご案内">
            <p className={styles.articleCtaTitle}>痛みや不調でお悩みの方へ</p>
            <p>
              理学療法士が触診で痛みの原因を特定し、根本から施術します。横浜・桜木町駅から徒歩5分。
            </p>
            <div className={ui.buttons}>
              <a className={ui.primary} href={contact.reserveUrl}>
                WEB予約する
              </a>
              <Link className={ui.secondary} href="/plan">
                プラン・料金を見る
              </Link>
            </div>
          </section>

          {relatedPosts.length > 0 && (
            <section className={styles.related} aria-labelledby="related-title">
              <h2 className={styles.relatedTitle} id="related-title">
                関連記事
              </h2>
              <ul className={styles.relatedList}>
                {relatedPosts.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className={styles.relatedItem}
                    >
                      <span className={styles.relatedImage}>
                        {p.eyecatch && (
                          <Image
                            src={p.eyecatch.url}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 240px, 100vw"
                          />
                        )}
                      </span>
                      <span className={styles.relatedName}>{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className={styles.prevNext} aria-label="前後の記事">
            {prevPost.slug && (
              <Link className={styles.prev} href={`/blog/${prevPost.slug}`}>
                <span className={styles.prevNextLabel}>‹ 前の記事</span>
                {prevPost.title}
              </Link>
            )}
            {nextPost.slug && (
              <Link className={styles.next} href={`/blog/${nextPost.slug}`}>
                <span className={styles.prevNextLabel}>次の記事 ›</span>
                {nextPost.title}
              </Link>
            )}
          </nav>
        </article>

        <Sidebar categories={categories} recentPosts={recentPosts} />
      </div>
    </>
  )
}

export async function getStaticPaths() {
  const allSlugs = await getAllSlugs()
  return {
    paths: allSlugs.map(({ slug }) => `/blog/${slug}`),
    fallback: 'blocking',
  }
}

export async function getStaticProps(context) {
  const slug = context.params.slug
  const post = await getPostBySlug(slug)

  if (!post) {
    return { notFound: true }
  }

  const eyecatch = { ...(post.eyecatch ?? eyecatchLocal) }
  const { base64 } = await getPlaiceholder(eyecatch.url)
  eyecatch.blurDataURL = base64

  const allSlugs = await getAllSlugs()
  const [prevPost, nextPost] = prevNextPost(allSlugs, slug)
  const recentPosts = allSlugs
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map(({ slug, title, eyecatch }) => ({
      slug,
      title,
      eyecatch: eyecatch ? { url: eyecatch.url } : null,
    }))

  const content = post.content ?? ''
  const manualToc = hasManualToc(content)
  const [intro, body] = manualToc ? ['', content] : splitIntro(content)
  const category = Array.isArray(post.categories)
    ? post.categories[0]
    : post.categories

  // 同じカテゴリーの記事を 3 件（記事の最後の「関連記事」）
  const relatedPosts = category
    ? (await getRelatedPosts(category.id, slug)).map((p) => ({
        slug: p.slug,
        title: p.title,
        eyecatch: p.eyecatch ? { url: p.eyecatch.url } : null,
      }))
    : []

  return {
    props: {
      slug,
      title: post.title,
      description: makeExcerpt(content),
      publish: post.publishDate ?? null,
      intro,
      body,
      toc: manualToc ? [] : makeToc(content),
      eyecatch,
      category: category ? { name: category.name, slug: category.slug } : null,
      prevPost: { title: prevPost.title, slug: prevPost.slug },
      nextPost: { title: nextPost.title, slug: nextPost.slug },
      recentPosts,
      relatedPosts,
      categories: await getCategoryLinks(),
    },
  }
}
