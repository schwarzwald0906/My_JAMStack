import Link from 'next/link'
import styles from 'styles/blog.module.css'

const pageHref = (n) => (n === 1 ? '/blog' : `/blog/page/${n}`)

// ブログ一覧のページ送り（1 2 3 … 次へ）
export default function Pager({ current, total }) {
  if (total <= 1) return null
  const pages = Array.from({ length: total }, (_, i) => i + 1)
  return (
    <nav className={styles.pager} aria-label="ページ送り">
      {current > 1 && (
        <Link className={styles.pagerStep} href={pageHref(current - 1)}>
          ‹ 前へ
        </Link>
      )}
      {pages.map((n) => (
        <Link
          key={n}
          href={pageHref(n)}
          className={styles.pagerNum}
          aria-current={n === current ? 'page' : undefined}
          aria-label={`${n}ページ目`}
        >
          {n}
        </Link>
      ))}
      {current < total && (
        <Link className={styles.pagerStep} href={pageHref(current + 1)}>
          次へ ›
        </Link>
      )}
    </nav>
  )
}
