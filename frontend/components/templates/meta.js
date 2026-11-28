import Head from 'next/head'
import { siteMeta } from 'lib/constants'
import { useRouter } from 'next/router'
import { absoluteUrl, buildTitle, buildUrl } from 'lib/seo'

const { siteName, siteDesc, siteUrl, siteLocale, siteType, siteIcon } = siteMeta

// ページごとの <head>。引数はすべて省略できる
// - titleSuffix: 「ページ名｜」の後ろを変えたいとき（ブログ記事は短くする）
// - ogImage: { url, width, height }。省略時はサイト共通の画像
// - ogType: 'website'（既定）/ 'article'
// - jsonLd: 構造化データのオブジェクトの配列
export default function Meta({
  pageTitle,
  pageDesc,
  titleSuffix,
  ogImage = siteMeta.ogImage,
  ogType = siteType,
  jsonLd = [],
}) {
  const title = buildTitle(pageTitle, siteMeta, titleSuffix)
  const desc = pageDesc ?? siteDesc
  const router = useRouter()
  const url = buildUrl(siteUrl, router.asPath)

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={siteLocale} />
      <meta property="og:image" content={absoluteUrl(siteUrl, ogImage.url)} />
      {ogImage.width && (
        <meta property="og:image:width" content={String(ogImage.width)} />
      )}
      {ogImage.height && (
        <meta property="og:image:height" content={String(ogImage.height)} />
      )}
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="icon" href={siteIcon} />
      <link rel="apple-touch-icon" href={siteIcon} />
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON の中の </script> で HTML が切れないように < をエスケープする
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </Head>
  )
}
