// 検索エンジン・ SNS 向けの URL / タイトル / 構造化データ（JSON-LD）を組み立てる
// Node のテスト（lib/seo.test.mjs）とサイトマップ生成スクリプトからも読むので、
// ここでは何も import せず、必要な値はすべて引数で受け取る

// サイトの URL とパスをつなぐ。二重スラッシュ・?query ・#hash を落とす
// TOP は末尾 / あり、それ以外は next export の出力に合わせて末尾 / なし
export function buildUrl(siteUrl, path = '/') {
  const origin = siteUrl.replace(/\/+$/, '')
  const clean = (path || '/')
    .split(/[?#]/)[0]
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
  return clean ? `${origin}/${clean}` : `${origin}/`
}

// 画像などの URL を絶対 URL にする（microCMS の画像はすでに絶対 URL）
export function absoluteUrl(siteUrl, url) {
  return /^https?:\/\//.test(url) ? url : buildUrl(siteUrl, url)
}

// ページ名が無ければ TOP 用のタイトル、あれば「ページ名｜短いサイト名」
export function buildTitle(pageTitle, { siteTitle, siteTitleShort }, suffix) {
  if (!pageTitle) return siteTitle
  return `${pageTitle}｜${suffix ?? siteTitleShort}`
}

// 検索結果に出る「サイト名」用（TOP にだけ出す）
export function websiteJsonLd(siteMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteMeta.siteName,
    alternateName: siteMeta.siteAltName,
    url: buildUrl(siteMeta.siteUrl, '/'),
  }
}

// 院長（ブログの著者・院の創業者）
export function ownerJsonLd(siteMeta) {
  return {
    '@type': 'Person',
    name: siteMeta.owner.name,
    jobTitle: siteMeta.owner.jobTitle,
    url: buildUrl(siteMeta.siteUrl, '/about'),
  }
}

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

// 地図・営業時間・電話を Google に伝える（TOP に出す）
export function localBusinessJsonLd(siteMeta, contact) {
  const { opens, closes, closedDays } = contact.openingHours
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: siteMeta.siteName,
    alternateName: siteMeta.siteAltName,
    description: siteMeta.siteDesc,
    url: buildUrl(siteMeta.siteUrl, '/'),
    image: absoluteUrl(siteMeta.siteUrl, siteMeta.ogImage.url),
    telephone: contact.tel,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'JP',
      addressRegion: contact.addressParts.region,
      addressLocality: contact.addressParts.locality,
      streetAddress: contact.addressParts.street,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    },
    hasMap: contact.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: DAYS.filter((d) => !closedDays.includes(d)),
        opens,
        closes,
      },
    ],
    founder: ownerJsonLd(siteMeta),
  }
}

// ブログ記事
export function blogPostingJsonLd(
  siteMeta,
  { path, title, description, image, datePublished }
) {
  const url = buildUrl(siteMeta.siteUrl, path)
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: [absoluteUrl(siteMeta.siteUrl, image ?? siteMeta.ogImage.url)],
    author: ownerJsonLd(siteMeta),
    publisher: {
      '@type': 'Organization',
      name: siteMeta.siteName,
      url: buildUrl(siteMeta.siteUrl, '/'),
    },
    mainEntityOfPage: url,
  }
  if (datePublished) data.datePublished = datePublished
  return data
}

// パンくず。items は [{ name, path }]（画面のパンくずと同じ並び）
export function breadcrumbJsonLd(siteUrl, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: buildUrl(siteUrl, path),
    })),
  }
}

// out/ 内の HTML ファイルの相対パスを、サイトマップに載せる URL のパスにする
// 載せないファイル（404 ページなど）は null
export function htmlFileToPath(file) {
  const normalized = file.replace(/\\/g, '/').replace(/^\/+/, '')
  if (!normalized.endsWith('.html')) return null
  if (/(^|\/)(404|500)\.html$/.test(normalized)) return null
  const withoutExt = normalized.replace(/\.html$/, '')
  if (withoutExt === 'index') return '/'
  return `/${withoutExt.replace(/\/index$/, '')}`
}

// サイトマップの XML
export function buildSitemap(siteUrl, paths) {
  const urls = [...new Set(paths)]
    .sort()
    .map((p) => `  <url><loc>${escapeXml(buildUrl(siteUrl, p))}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
