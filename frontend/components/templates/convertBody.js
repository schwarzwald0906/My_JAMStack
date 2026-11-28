import parse from 'html-react-parser'
import Image from 'next/image'
import { siteMeta } from 'lib/constants'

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
        const { src, alt, width, height } = node.attribs
        return (
          <Image
            layout="responsive"
            src={src}
            width={width}
            height={height}
            alt={alt}
            sizes="(min-width:768px)768px,100vw"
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
