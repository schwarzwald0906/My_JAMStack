import { Html, Head, Main, NextScript } from 'next/document'
import { siteMeta } from 'lib/constants'

// <html lang="ja"> を指定するためだけの Document
export default function Document() {
  return (
    <Html lang={siteMeta.siteLang}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
