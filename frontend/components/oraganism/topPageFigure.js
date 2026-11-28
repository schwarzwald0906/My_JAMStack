import styles from 'styles/topPageFigure.module.css'

// 「一般的な施術」と「当院の施術」が、原因→結果→症状のどこまで届くかを比べる図
// PC は 3 段の流れと帯の表、スマホは 2 枚のチェックリストカードで見せる

const stages = [
  { key: 'cause', label: '原因', name: '神経系・インナーマッスルの不調' },
  { key: 'result', label: '結果', name: '身体の歪み' },
  { key: 'symptom', label: '症状', name: '痛み・しびれ' },
]

const plans = [
  {
    key: 'general',
    name: '一般的な施術',
    reach: { cause: null, result: '整える', symptom: '和らげる' },
    summary: '原因が残るので',
    conclusion: '再発しやすい',
  },
  {
    key: 'ours',
    name: '当院の施術',
    reach: { cause: '取り除く', result: '整える', symptom: '改善する' },
    summary: '原因から取り除くので',
    conclusion: '再発しにくい身体へ',
  },
]

function Check({ on }) {
  return on ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export default function TopPageFigure() {
  return (
    <figure className={styles.figure}>
      <figcaption className="sr-only">
        一般的な施術は身体の歪みと痛みまでしか届かず再発しやすい。当院の施術は原因の神経系・インナーマッスルから整えるので再発しにくい。
      </figcaption>

      {/* PC：3 段の流れと、届く範囲の帯 */}
      <div className={styles.table} aria-hidden="true">
        <span />
        {stages.map((s, i) => (
          <div key={s.key} className={styles.stageCell}>
            {i > 0 && <span className={styles.arrow}>→</span>}
            <div className={styles[`stage_${s.key}`]}>
              <span className={styles.stageLabel}>{s.label}</span>
              {s.name}
            </div>
          </div>
        ))}

        <span className={styles.rowLabel}>一般的な施術</span>
        <div className={styles.miss}>届かない</div>
        <div className={styles.barGeneral}>
          歪みと痛みに対処 → <b>再発しやすい</b>
        </div>

        <span className={styles.rowLabelOurs}>当院の施術</span>
        <div className={styles.barOurs}>
          原因から整える → <b>再発しにくい身体へ</b>
        </div>
      </div>

      {/* スマホ：2 枚のチェックリスト */}
      <div className={styles.cards} aria-hidden="true">
        {plans.map((p) => (
          <div key={p.key} className={styles[`card_${p.key}`]}>
            <p className={styles.cardTitle}>{p.name}</p>
            <ul className={styles.cardList}>
              {stages.map((s) => {
                const action = p.reach[s.key]
                return (
                  <li
                    key={s.key}
                    className={action ? styles.hit : styles.notHit}
                  >
                    <span className={styles.mark}>
                      <Check on={Boolean(action)} />
                    </span>
                    <span className={styles.what}>
                      <span className={styles.whatLabel}>{s.label}</span>
                      {s.name}
                    </span>
                    <span className={styles.action}>
                      {action ?? '届かない'}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className={styles.cardFoot}>
              {p.summary} <b>{p.conclusion}</b>
            </p>
          </div>
        ))}
      </div>
    </figure>
  )
}
