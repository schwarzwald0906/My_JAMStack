// 実行: yarn test（node --test。追加の依存は不要）
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  absoluteUrl,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  buildSitemap,
  buildTitle,
  buildUrl,
  htmlFileToPath,
  localBusinessJsonLd,
  websiteJsonLd,
} from './seo.mjs'

const siteMeta = {
  siteName: 'FLUXUS LOCUS',
  siteAltName: 'フラクサス ローカス',
  siteTitle: 'TOP のタイトル',
  siteTitleShort: '短いサイト名',
  siteDesc: '説明',
  siteUrl: 'https://example.com/',
  ogImage: { url: '/og-image.jpg', width: 1200, height: 630 },
  owner: { name: '行之内真人', jobTitle: '理学療法士' },
}

const contact = {
  tel: '070-0000-0000',
  addressParts: {
    region: '神奈川県',
    locality: '横浜市中区',
    street: '太田町 6 丁目 86',
  },
  geo: { lat: 35.4, lng: 139.6 },
  mapUrl: 'https://maps.example/x',
  openingHours: { opens: '09:30', closes: '20:00', closedDays: ['Wednesday'] },
}

test('buildUrl: スラッシュを 1 つにまとめる', () => {
  assert.equal(
    buildUrl('https://example.com/', '/about'),
    'https://example.com/about'
  )
  assert.equal(
    buildUrl('https://example.com', '/about'),
    'https://example.com/about'
  )
  assert.equal(
    buildUrl('https://example.com/', 'about'),
    'https://example.com/about'
  )
  assert.equal(
    buildUrl('https://example.com', 'about/'),
    'https://example.com/about'
  )
})

test('buildUrl: TOP は末尾スラッシュあり', () => {
  assert.equal(buildUrl('https://example.com/', '/'), 'https://example.com/')
  assert.equal(buildUrl('https://example.com/', ''), 'https://example.com/')
  assert.equal(buildUrl('https://example.com/'), 'https://example.com/')
})

test('buildUrl: query と hash を落とす', () => {
  assert.equal(
    buildUrl('https://example.com/', '/blog/a?utm=1#toc'),
    'https://example.com/blog/a'
  )
  assert.equal(
    buildUrl('https://example.com/', '/#flow'),
    'https://example.com/'
  )
})

test('absoluteUrl: 絶対 URL はそのまま、相対はサイトの URL を付ける', () => {
  const cms = 'https://images.microcms-assets.io/a.jpg'
  assert.equal(absoluteUrl('https://example.com/', cms), cms)
  assert.equal(
    absoluteUrl('https://example.com/', '/og-image.jpg'),
    'https://example.com/og-image.jpg'
  )
})

test('buildTitle', () => {
  assert.equal(buildTitle(undefined, siteMeta), 'TOP のタイトル')
  assert.equal(buildTitle('アクセス', siteMeta), 'アクセス｜短いサイト名')
  assert.equal(
    buildTitle('記事', siteMeta, 'FLUXUS LOCUS'),
    '記事｜FLUXUS LOCUS'
  )
})

test('websiteJsonLd', () => {
  const d = websiteJsonLd(siteMeta)
  assert.equal(d['@type'], 'WebSite')
  assert.equal(d.name, 'FLUXUS LOCUS')
  assert.equal(d.url, 'https://example.com/')
})

test('localBusinessJsonLd: 住所・電話・営業時間（定休日を除く）', () => {
  const d = localBusinessJsonLd(siteMeta, contact)
  assert.equal(d['@type'], 'HealthAndBeautyBusiness')
  assert.equal(d.telephone, '070-0000-0000')
  assert.equal(d.address.addressRegion, '神奈川県')
  assert.equal(d.address.addressLocality, '横浜市中区')
  assert.equal(d.address.streetAddress, '太田町 6 丁目 86')
  assert.equal(d.image, 'https://example.com/og-image.jpg')
  assert.deepEqual(d.geo, {
    '@type': 'GeoCoordinates',
    latitude: 35.4,
    longitude: 139.6,
  })
  const [hours] = d.openingHoursSpecification
  assert.equal(hours.opens, '09:30')
  assert.equal(hours.closes, '20:00')
  assert.equal(hours.dayOfWeek.length, 6)
  assert.ok(!hours.dayOfWeek.includes('Wednesday'))
  assert.equal(d.founder.name, '行之内真人')
})

test('blogPostingJsonLd: 画像は絶対 URL、無ければ既定画像', () => {
  const withImage = blogPostingJsonLd(siteMeta, {
    path: '/blog/a',
    title: 'タイトル',
    description: '抜粋',
    image: 'https://images.microcms-assets.io/a.jpg',
    datePublished: '2023-01-01T00:00:00.000Z',
  })
  assert.deepEqual(withImage.image, ['https://images.microcms-assets.io/a.jpg'])
  assert.equal(withImage.mainEntityOfPage, 'https://example.com/blog/a')
  assert.equal(withImage.datePublished, '2023-01-01T00:00:00.000Z')
  assert.equal(withImage.author.jobTitle, '理学療法士')

  const noImage = blogPostingJsonLd(siteMeta, {
    path: '/blog/b',
    title: 'タイトル',
    description: '抜粋',
    image: null,
    datePublished: null,
  })
  assert.deepEqual(noImage.image, ['https://example.com/og-image.jpg'])
  assert.ok(!('datePublished' in noImage))
})

test('breadcrumbJsonLd: 並び順と URL', () => {
  const d = breadcrumbJsonLd('https://example.com/', [
    { name: 'ホーム', path: '/' },
    { name: 'ブログ', path: '/blog' },
    { name: '記事', path: '/blog/a' },
  ])
  assert.equal(d.itemListElement.length, 3)
  assert.deepEqual(
    d.itemListElement.map((i) => [i.position, i.item]),
    [
      [1, 'https://example.com/'],
      [2, 'https://example.com/blog'],
      [3, 'https://example.com/blog/a'],
    ]
  )
})

test('htmlFileToPath', () => {
  assert.equal(htmlFileToPath('index.html'), '/')
  assert.equal(htmlFileToPath('about.html'), '/about')
  assert.equal(htmlFileToPath('blog/foo.html'), '/blog/foo')
  assert.equal(htmlFileToPath('blog/category/a.html'), '/blog/category/a')
  assert.equal(htmlFileToPath('blog/index.html'), '/blog')
  assert.equal(htmlFileToPath('404.html'), null)
  assert.equal(htmlFileToPath('_next/static/x.js'), null)
})

test('buildSitemap: 重複を除き、URL をエスケープする', () => {
  const xml = buildSitemap('https://example.com/', [
    '/',
    '/about',
    '/about',
    '/a&b',
  ])
  assert.equal((xml.match(/<url>/g) || []).length, 3)
  assert.ok(xml.includes('<loc>https://example.com/</loc>'))
  assert.ok(xml.includes('<loc>https://example.com/a&amp;b</loc>'))
})

test('サイトマップのスクリプトの URL が siteMeta.siteUrl と同じ', async () => {
  const { readFile } = await import('node:fs/promises')
  const constants = await readFile(
    new URL('./constants.js', import.meta.url),
    'utf8'
  )
  const script = await readFile(
    new URL('../scripts/generate-sitemap.mjs', import.meta.url),
    'utf8'
  )
  const siteUrl = constants.match(/siteUrl: '([^']+)'/)[1]
  const scriptUrl = script.match(/SITE_URL = '([^']+)'/)[1]
  assert.equal(scriptUrl, siteUrl)
})
