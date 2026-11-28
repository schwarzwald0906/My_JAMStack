import Image from 'next/image'
import Link from 'next/link'
import styles from 'styles/blog.module.css'
import ConvertDate from 'components/atom/convertDate'

export default function PostCard({ post, priority = false }) {
  const { title, slug, eyecatch, category, publishDate, excerpt } = post
  const href = `/blog/${slug}`
  return (
    <article className={styles.card}>
      <Link
        href={href}
        className={styles.cardImage}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={eyecatch.url}
          alt=""
          fill
          sizes="(min-width: 768px) 280px, 100vw"
          placeholder={eyecatch.blurDataURL ? 'blur' : 'empty'}
          blurDataURL={eyecatch.blurDataURL}
          priority={priority}
        />
        {category && (
          <span className={styles.badgeOnImage}>{category.name}</span>
        )}
      </Link>
      <div className={styles.cardBody}>
        <h2 className={styles.cardTitle}>
          <Link href={href}>{title}</Link>
        </h2>
        {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
        <div className={styles.cardMeta}>
          {publishDate && <ConvertDate dateISO={publishDate} />}
          <Link
            href={href}
            className={styles.more}
            aria-hidden="true"
            tabIndex={-1}
          >
            続きを読む ›
          </Link>
        </div>
      </div>
    </article>
  )
}
