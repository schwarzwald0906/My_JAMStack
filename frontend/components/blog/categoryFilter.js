import Link from 'next/link'
import styles from 'styles/blog.module.css'

export default function CategoryFilter({ categories = [], current = null }) {
  const items = [{ slug: null, name: 'すべて' }, ...categories]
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
