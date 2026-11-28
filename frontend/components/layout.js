import { Noto_Sans_JP } from 'next/font/google'
import Footer from './templates/footer'
import Header from './templates/header'
import StickyCta from './templates/stickyCta'
import styles from 'styles/layout.module.css'

// 本文・見出し用。太字（700）まで使うので Google Fonts から読み込む
// weight を指定しないと可変フォント 1 本になり、CSS が 3 分の 1 で済む
const noto = Noto_Sans_JP({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-noto',
})

export default function Layout({ children }) {
  return (
    <div className={`${styles.container} ${noto.variable}`}>
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyCta />
    </div>
  )
}
