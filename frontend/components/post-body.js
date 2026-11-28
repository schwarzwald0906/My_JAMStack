import styles from 'styles/post-body.module.css'

// variant="article" はブログ記事本文用。見出し・本文・リンクのスタイルを当てる
// それ以外（トップ・ about ・アクセスのカードの外枠）は default のまま使う
export default function PostBody({ children, variant = 'default' }) {
  const className =
    variant === 'article' ? `${styles.stack} ${styles.article}` : styles.stack
  return <div className={className}>{children}</div>
}
