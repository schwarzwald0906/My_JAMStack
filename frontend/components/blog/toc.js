import styles from 'styles/blog.module.css'

// 本文の h2・h3 から作った目次。h3 は直前の h2 の下に入れる
export default function Toc({ items }) {
  if (items.length < 2) return null
  const groups = []
  items.forEach((item) => {
    if (item.level === 2 || groups.length === 0) {
      groups.push({ ...item, children: [] })
    } else {
      groups[groups.length - 1].children.push(item)
    }
  })
  return (
    <nav className={styles.toc} aria-labelledby="toc-title">
      <p className={styles.tocTitle} id="toc-title">
        目次
      </p>
      <ol>
        {groups.map((g, i) => (
          <li key={g.id}>
            <a href={`#${g.id}`}>
              <span className={styles.tocNo}>{i + 1}</span>
              {g.text}
            </a>
            {g.children.length > 0 && (
              <ol>
                {g.children.map((c, j) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`}>
                      <span className={styles.tocNo}>
                        {i + 1}-{j + 1}
                      </span>
                      {c.text}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
