import Link from 'next/link'
import styles from 'styles/blog.module.css'
import { FILTER_CATEGORIES } from 'lib/blogConfig'

export default function CategoryFilter({ current = null }) {
  const items = [{ slug: null, name: 'すべて' }, ...FILTER_CATEGORIES]
  return (
    <nav className={styles.filter} aria-label="カテゴリーで絞り込み">
      {items.map(({ slug, name }) => (
        <Link
          key={name}
          href={slug ? `/blog/category/${slug}` : '/blog'}
          className={styles.chip}
          aria-current={current === slug ? 'page' : undefined}
        >
          {name}
        </Link>
      ))}
    </nav>
  )
}
