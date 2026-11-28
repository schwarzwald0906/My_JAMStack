import styles from 'styles/stickyCta.module.css'
import { contact } from 'lib/constants'

// スマホだけ画面下に固定する予約ボタン
export default function StickyCta() {
  return (
    <div className={styles.bar}>
      <a className={styles.tel} href={contact.telHref}>
        電話
      </a>
      <a className={styles.reserve} href={contact.reserveUrl}>
        WEB予約する
      </a>
    </div>
  )
}
