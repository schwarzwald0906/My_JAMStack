import parse from 'html-react-parser'
import Image from 'next/image'
import { siteMeta } from 'lib/constants'
import imageLoader from 'lib/imageLoader'

const SITE_ORIGIN = new URL(siteMeta.siteUrl).origin

// microCMS のエディタで「新しいタブで開く」付きで入れたサイト内リンク（目次・関連記事・トップへのリンク）を
// 同じタブで開くようにする。https://fluxus-locus.link/... はパス（/blog/...#見出し）に直すので、
// 同じ記事の目次はページを読み込み直さずに見出しへ移動する。外部サイトへのリンクはそのまま新しいタブで開く
function toInternalPath(href) {
  if (!href) return null
  if (href.startsWith('#') || href.startsWith('/')) return href
  try {
    const url = new URL(href)
    if (url.origin !== SITE_ORIGIN) return null
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return null
  }
}

export default function ConvertBody({ contentHTML }) {
  const contentReact = parse(contentHTML, {
    replace: (node) => {
      if (node.name === 'img') {
        const { src, alt = '', width, height } = node.attribs
        // 幅・高さの入っていない画像（他のサービスから貼り付けたもの）は next/image に渡せないので、
        // 縮小した URL だけ作ってそのまま表示する
        if (!width || !height) {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageLoader({ src, width: 1440 })}
              alt={alt}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: 'auto' }}
            />
          )
        }
        return (
          <Image
            src={src}
            width={Number(width)}
            height={Number(height)}
            alt={alt}
            sizes="(min-width: 1024px) 720px, 100vw"
            style={{ width: '100%', height: 'auto' }}
          />
        )
      }
      if (node.name === 'a') {
        const path = toInternalPath(node.attribs.href)
        if (path !== null) {
          // attribs を書き換えて返さなければ、html-react-parser が書き換え後の属性で <a> を作る
          node.attribs.href = path
          delete node.attribs.target
          delete node.attribs.rel
        }
      }
    },
  })
  return <>{contentReact}</>
}
