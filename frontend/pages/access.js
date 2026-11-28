import Image from 'next/image'
import ui from 'styles/ui.module.css'
import styles from 'styles/access.module.css'
import Meta from 'components/templates/meta'
import PageIntro from 'components/ui/pageIntro'
import SectionHeading from 'components/ui/sectionHeading'
import { contact } from 'lib/constants'

import navi2 from 'public/images/access/navi2.webp'
import navi3 from 'public/images/access/navi3.webp'
import navi4 from 'public/images/access/navi4.webp'
import navi5 from 'public/images/access/navi5.webp'

const route = [
  {
    image: navi2,
    alt: '桜木町駅 新南口の改札を出たところ',
    text: '新南口の改札を出たら、左へ道なりに歩きます。',
  },
  {
    image: navi3,
    alt: '横断歩道の先にある弁天橋',
    text: '横断歩道を渡り、右側の弁天橋を渡ります。',
  },
  {
    image: navi4,
    alt: 'ファミリーマートと日本酒バルの並び',
    text: '右手にファミリーマートが見えてきます。その先の日本酒バル Clare さんの隣が入口です。',
  },
  {
    image: navi5,
    alt: '入口のインターホン（705 を押す）',
    text: '入口のインターホンで「705」を押してください。',
  },
]

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  )
}

export default function Access() {
  return (
    <>
      <Meta
        pageTitle="アクセス"
        pageDesc="FLUXUS LOCUS へのアクセス。JR 桜木町駅 新南口から徒歩5分、みなとみらい線 馬車道駅からも徒歩圏内。住所・営業時間・定休日と、駅からの道順を写真付きでご案内します。"
      />
      <PageIntro
        eyebrow="ACCESS"
        title="アクセス・営業時間"
        lead="桜木町駅 新南口から徒歩5分。馬車道駅からも歩けます。"
      />

      <section className={styles.overview}>
        <div className={`${ui.container} ${styles.overviewInner}`}>
          <div className={styles.info}>
            <dl className={styles.table}>
              <dt>施術院</dt>
              <dd>FLUXUS LOCUS（フラクサス ローカス）</dd>
              <dt>営業時間</dt>
              <dd className={styles.strong}>{contact.hours}</dd>
              <dt>定休日</dt>
              <dd>{contact.holiday}</dd>
              <dt>電話番号</dt>
              <dd>
                <a className={styles.link} href={contact.telHref}>
                  {contact.tel}
                </a>
              </dd>
              <dt>最寄り駅</dt>
              <dd>
                京浜東北線 桜木町駅（新南口）
                <br />
                みなとみらい線 馬車道駅
              </dd>
              <dt>住所</dt>
              <dd>{contact.address}</dd>
            </dl>
            <div className={ui.buttons}>
              <a className={ui.primary} href={contact.reserveUrl}>
                WEB予約する
              </a>
              <a className={ui.secondary} href={contact.telHref}>
                <PhoneIcon />
                {contact.tel}
              </a>
            </div>
          </div>
          <figure className={styles.map}>
            <iframe
              src={contact.mapEmbedUrl}
              title="FLUXUS LOCUS の地図（Google マップ）"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <figcaption>
              <span>横浜市中区太田町6丁目86 Opa Rivage 705</span>
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Googleマップで開く
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={ui.soft}>
        <div className={`${ui.container} ${ui.stack}`}>
          <SectionHeading eyebrow="ROUTE">
            桜木町駅 新南口からの道順
          </SectionHeading>
          <ol className={styles.route}>
            {route.map((r, i) => (
              <li key={r.alt} className={styles.routeItem}>
                <div className={styles.routeImage}>
                  <Image
                    src={r.image}
                    alt={r.alt}
                    fill
                    sizes="(min-width: 768px) 270px, 100vw"
                  />
                  <span className={styles.routeNo}>{i + 1}</span>
                </div>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
