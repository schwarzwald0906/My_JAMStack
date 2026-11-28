import { Html, Head, Main, NextScript } from 'next/document'
import { siteMeta } from 'lib/constants'

// ページの言語を日本語と明示する（読み上げソフト・自動翻訳・書体の選び方に効く）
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
