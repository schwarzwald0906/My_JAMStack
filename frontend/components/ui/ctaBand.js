import Link from 'next/link'
import ui from 'styles/ui.module.css'
import { contact } from 'lib/constants'

// ページ最後の予約の帯
export default function CtaBand({
  title = '痛みの原因から、一緒に治していきましょう',
  secondary = 'tel',
}) {
  return (
    <section className={ui.cta} aria-label="ご予約">
      <div className={ui.ctaInner}>
        <div>
          <h2 className={ui.ctaTitle}>{title}</h2>
          <p className={ui.ctaNote}>
            営業時間 {contact.hours} ／ {contact.holiday.replace('日', '')}定休
            ／ 桜木町駅 新南口から徒歩5分
          </p>
        </div>
        <div className={ui.buttons}>
          <a className={ui.ctaPrimary} href={contact.reserveUrl}>
            WEB予約する
          </a>
          {secondary === 'plan' ? (
            <Link className={ui.ctaSecondary} href="/plan">
              プラン・料金を見る
            </Link>
          ) : (
            <a className={ui.ctaSecondary} href={contact.telHref}>
              電話 {contact.tel}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
