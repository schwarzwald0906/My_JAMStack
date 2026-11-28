import Head from 'next/head'
import { siteMeta } from 'lib/constants'
import { useRouter } from 'next/router'

const {
  siteTitle,
  siteName,
  siteDesc,
  siteUrl,
  siteLocale,
  siteType,
  siteIcon,
  siteImage,
} = siteMeta

// siteUrl は末尾に / が付いているので、パスと二重にならないようにつなぐ
const toAbsolute = (path) => new URL(path, siteUrl).toString()

export default function Meta({
  pageTitle,
  pageDesc,
  pageImg,
  pageType = siteType,
  children,
}) {
  const title = pageTitle ? `${pageTitle} | ${siteTitle}` : siteTitle
  const desc = pageDesc ?? siteDesc
  const router = useRouter()
  const url = toAbsolute(router.asPath.split(/[?#]/)[0])
  const image = pageImg ? toAbsolute(pageImg) : toAbsolute(siteImage.url)

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <link rel="icon" href={siteIcon} />
      <link rel="apple-touch-icon" href={siteIcon} />

      {/* SNS・LINE で共有したときの表示 */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content={pageType} />
      <meta property="og:locale" content={siteLocale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      {!pageImg && (
        <>
          <meta property="og:image:width" content={siteImage.width} />
          <meta property="og:image:height" content={siteImage.height} />
        </>
      )}
      <meta name="twitter:card" content="summary_large_image" />

      {children}
    </Head>
  )
}
