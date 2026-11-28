import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from 'styles/nav.module.css'
import { contact } from 'lib/constants'

const items = [
  { href: '/', label: 'ホーム' },
  { href: '/about', label: 'FLUXUS LOCUSについて' },
  { href: '/plan', label: 'プラン・料金' },
  { href: '/access', label: 'アクセス' },
  { href: '/blog', label: 'ブログ' },
]

function isCurrent(pathname, href) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export default function Nav() {
  const [navIsOpen, setNavIsOpen] = useState(false)
  const { pathname, events } = useRouter()

  // ページを移ったらメニューを閉じる
  useEffect(() => {
    const close = () => setNavIsOpen(false)
    events.on('routeChangeStart', close)
    return () => events.off('routeChangeStart', close)
  }, [events])

  // メニューを開いている間は背景をスクロールさせない
  useEffect(() => {
    document.body.style.overflow = navIsOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [navIsOpen])

  return (
    <nav
      className={navIsOpen ? styles.open : styles.close}
      aria-label="グローバルナビ"
    >
      <button
        type="button"
        className={styles.btn}
        onClick={() => setNavIsOpen((prev) => !prev)}
        aria-label={navIsOpen ? 'メニューを閉じる' : 'メニューを開く'}
        aria-expanded={navIsOpen}
        aria-controls="global-nav-list"
      >
        <span className={styles.bar}></span>
      </button>

      <div className={styles.panel} id="global-nav-list">
        <ul className={styles.list}>
          {items.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={styles.link}
                aria-current={isCurrent(pathname, href) ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <a className={styles.reserve} href={contact.reserveUrl}>
            WEB予約
          </a>
          <a className={styles.tel} href={contact.telHref}>
            電話 {contact.tel}
          </a>
        </div>
      </div>
    </nav>
  )
}
