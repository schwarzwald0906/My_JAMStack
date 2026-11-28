// image-sources/ の元画像を、表示サイズに合わせて縮小した WebP として public/images/ に書き出す
// 使い方: node scripts/optimize-images.mjs
// 新しい画像を足すときは image-sources/ に置き、下の MAX_WIDTH に幅を足してから実行する
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'image-sources'
const OUT = 'public/images'

// フォルダごとの最大幅（px）。表示サイズの 2 倍程度
const MAX_WIDTH = {
  topPage: 1200,
  about: 1200,
  access: 1000,
  plan: 1000,
}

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

const files = (await walk(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))

for (const file of files) {
  const rel = path.relative(SRC, file)
  const folder = rel.split(path.sep)[0]
  const width = MAX_WIDTH[folder] ?? 1200
  const out = path.join(OUT, rel).replace(/\.(jpe?g|png)$/i, '.webp')
  await fs.mkdir(path.dirname(out), { recursive: true })
  await sharp(file)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(out)
  const [before, after] = await Promise.all([fs.stat(file), fs.stat(out)])
  console.log(
    `${rel}  ${Math.round(before.size / 1024)}KB -> ${Math.round(
      after.size / 1024
    )}KB`
  )
}

// SNS・LINE で共有したときの画像（1200×630 の JPEG。WebP は表示できないサービスがある）
const OGP_SOURCE = path.join(SRC, 'topPage/home-eyecatch.jpg')
const OGP_OUT = path.join(OUT, 'ogp.jpg')
await sharp(OGP_SOURCE)
  .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(OGP_OUT)
console.log(`ogp.jpg ${Math.round((await fs.stat(OGP_OUT)).size / 1024)}KB`)
