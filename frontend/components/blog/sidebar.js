import Image from 'next/image'
import Link from 'next/link'
import styles from 'styles/blog.module.css'
import ui from 'styles/ui.module.css'
import { contact } from 'lib/constants'
import { FILTER_CATEGORIES } from 'lib/blogConfig'
import profileImage from 'public/images/topPage/profile.webp'

export default function Sidebar({ recentPosts = [] }) {
  return (
    <aside className={styles.sidebar}>
      <section className={styles.widgetProfile}>
        <div className={styles.avatar}>
          <Image
            src={profileImage}
            alt="理学療法士 行之内真人"
            sizes="96px"
            placeholder="blur"
          />
        </div>
        <p className={styles.profileName}>
          <span>理学療法士</span>行之内 真人
        </p>
        <p className={styles.profileText}>
          横浜・桜木町駅から徒歩5分の整体院 FLUXUS LOCUS で施術しています。
        </p>
        <a
          className={`${ui.primary} ${styles.block}`}
          href={contact.reserveUrl}
        >
          WEB予約
        </a>
      </section>

      <section className={styles.widget}>
        <h2 className={styles.widgetTitle}>カテゴリー</h2>
        <ul className={styles.catList}>
          {FILTER_CATEGORIES.map(({ slug, name }) => (
            <li key={slug}>
              <Link href={`/blog/category/${slug}`}>
                <span>{name}</span>
                <span aria-hidden="true">›</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {recentPosts.length > 0 && (
        <section className={styles.widget}>
          <h2 className={styles.widgetTitle}>新着記事</h2>
          <ul className={styles.recent}>
            {recentPosts.map(({ slug, title, eyecatch }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`}>
                  <span className={styles.recentImage}>
                    {eyecatch && (
                      <Image src={eyecatch.url} alt="" fill sizes="88px" />
                    )}
                  </span>
                  <span>{title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  )
}
