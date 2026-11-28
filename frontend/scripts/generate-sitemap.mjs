// next export の後に out/ の HTML を集めて out/sitemap.xml を書き出す
// 使い方: node scripts/generate-sitemap.mjs（yarn build の最後に自動で実行される）
// microCMS は呼ばないので API キーは不要
import fs from 'node:fs/promises'
import path from 'node:path'
import { buildSitemap, htmlFileToPath } from '../lib/seo.mjs'

const OUT = 'out'
// lib/constants.js の siteMeta.siteUrl と同じ値（constants.js はエイリアス import の都合で Node から読めない）
const SITE_URL = 'https://fluxus-locus.link/'

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((e) => {
      const p = path.join(dir, e.name)
      return e.isDirectory() ? walk(p) : [p]
    })
  )
  return files.flat()
}

const paths = (await walk(OUT))
  .map((f) => htmlFileToPath(path.relative(OUT, f)))
  .filter(Boolean)

await fs.writeFile(path.join(OUT, 'sitemap.xml'), buildSitemap(SITE_URL, paths))
console.log(`sitemap.xml: ${paths.length} URLs`)
