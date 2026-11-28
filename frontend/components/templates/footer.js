import Link from 'next/link'
import styles from 'styles/footer.module.css'
import Social from 'components/atom/social'
import { contact } from 'lib/constants'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            FLUXUS LOCUS
          </Link>
          <p className={styles.tagline}>
            横浜・桜木町の整体院 フラクサス ローカス
          </p>
          <Social />
        </div>
        <dl className={styles.info}>
          <dt>電話</dt>
          <dd>
            <a href={contact.telHref}>{contact.tel}</a>
          </dd>
          <dt>営業時間</dt>
          <dd>
            {contact.hours}（{contact.holiday}定休）
          </dd>
          <dt>住所</dt>
          <dd>{contact.address}</dd>
        </dl>
        <ul className={styles.links}>
          <li>
            <Link href="/about">FLUXUS LOCUSについて</Link>
          </li>
          <li>
            <Link href="/plan">プラン・料金</Link>
          </li>
          <li>
            <Link href="/access">アクセス</Link>
          </li>
          <li>
            <Link href="/blog">ブログ</Link>
          </li>
        </ul>
      </div>
      <p className={styles.copyright}>
        © {new Date().getFullYear()} FLUXUS LOCUS
      </p>
    </footer>
  )
}
