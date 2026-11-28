// next/image の loader（静的書き出しのため、Next の画像最適化サーバーは使えない）
// - microCMS の画像は、画像 API で表示幅に縮小した WebP を返す
// - public/ の画像は、scripts/optimize-images.mjs で WebP に変換済みなのでそのまま返す
export default function imageLoader({ src, width, quality }) {
  if (src.startsWith('https://images.microcms-assets.io/')) {
    const url = new URL(src)
    url.searchParams.set('w', String(width))
    url.searchParams.set('fm', 'webp')
    url.searchParams.set('q', String(quality || 75))
    return url.toString()
  }
  return src
}
