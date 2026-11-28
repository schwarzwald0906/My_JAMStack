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
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            </svg>
            <span className="sr-only">電話 </span>
            {contact.tel}
          </a>
        </div>
      </div>
    </nav>
  )
}
