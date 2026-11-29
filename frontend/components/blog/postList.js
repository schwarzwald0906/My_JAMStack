import styles from 'styles/blog.module.css'
import ui from 'styles/ui.module.css'
import PostCard from './postCard'
import CategoryFilter from './categoryFilter'
import Pager from './pager'
import Sidebar from './sidebar'

// ブログ一覧（全件・カテゴリー別）の共通レイアウト
export default function PostList({
  title,
  lead,
  posts,
  currentCategory = null,
  showFilter = true,
  page = 1,
  totalPages = 1,
  recentPosts = [],
  categories = [],
}) {
  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        <div className={styles.listHead}>
          <h1 className={ui.pageTitle}>{title}</h1>
          {lead && <p className={styles.listLead}>{lead}</p>}
        </div>
        {showFilter && (
          <CategoryFilter categories={categories} current={currentCategory} />
        )}
        {posts.length > 0 ? (
          <div className={styles.cards}>
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} priority={i === 0} />
            ))}
          </div>
        ) : (
          <p>記事はまだありません。</p>
        )}
        <Pager current={page} total={totalPages} />
      </div>
      <Sidebar categories={categories} recentPosts={recentPosts} />
    </div>
  )
}
