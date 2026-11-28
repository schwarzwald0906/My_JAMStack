import Image from 'next/image'
import Link from 'next/link'
import ui from 'styles/ui.module.css'
import styles from 'styles/plan.module.css'
import Meta from 'components/templates/meta'
import PageIntro from 'components/ui/pageIntro'
import SectionHeading from 'components/ui/sectionHeading'
import CtaBand from 'components/ui/ctaBand'
import { contact } from 'lib/constants'

import basicPlan from 'public/images/plan/basicPlan.webp'
import trainingPlan from 'public/images/plan/trainingPlan.webp'
import beautyPlan from 'public/images/plan/beautyPlan.webp'

// 料金はここだけで管理する（カードと一覧表の両方で使う）
const STANDARD_PRICES = {
  first60: 9800,
  first90: 12000,
  normal60: 12000,
  normal90: 15000,
}

const PRICE_COLUMNS = [
  { key: 'first60', label: '初回 60分' },
  { key: 'first90', label: '初回 90分' },
  { key: 'normal60', label: '通常 60分' },
  { key: 'normal90', label: '通常 90分' },
]

const plans = [
  {
    name: '症状改善プラン',
    target: '痛み・しびれを根本から',
    image: basicPlan,
    alt: '症状改善プラン：膝まわりを施術している様子',
    prices: STANDARD_PRICES,
    desc: '腰痛・肩こり・膝の痛みから、椎間板ヘルニアなどの脊椎疾患、骨折後の後遺症まで。原因の神経系・インナーマッスルから整えます。',
  },
  {
    name: 'トレーニングプラン',
    target: 'スポーツ・パフォーマンス向上',
    image: trainingPlan,
    alt: 'トレーニングプラン：体幹の動きを指導している様子',
    prices: STANDARD_PRICES,
    desc: 'インナーマッスルの身体の使い方で、スポーツ障害を予防するだけでなく、パワー・バランス・スピード・柔軟性を高める身体の土台を作ります。',
  },
  {
    name: '美容プラン',
    target: '内側からスリムに',
    image: beautyPlan,
    alt: '美容プラン：うつ伏せで背中をケアしている様子',
    prices: { normal90: 18000 },
    desc: '深部筋膜までケア。全身のリンパケア・インナーマッスルトレーニング・痛くない小顔ケアが受けられる、90分の特別なアプローチです。着替えは不要です。',
  },
]

const symptoms = [
  '腰痛',
  '肩こり',
  '膝の痛み・変形',
  '変形性股関節症',
  '変形性膝関節症',
  '頚椎症',
  'ムチ打ち',
  '椎間板ヘルニアなどの脊椎疾患',
  '五十肩',
  '腱鞘炎',
  '半月板損傷',
  '頭痛（片頭痛・緊張性頭痛）',
  '靭帯損傷・ネンザ',
  '外反母趾',
  '骨折後の後遺症',
  '神経痛',
]

const yen = (n) => n.toLocaleString('ja-JP')

export default function Plan() {
  return (
    <>
      <Meta pageTitle="プラン・料金" pageDesc="施術プランと料金のご案内" />
      <PageIntro
        eyebrow="PLAN"
        title="プラン・料金"
        lead="あなたの希望や悩みに合わせた効果的なケアと運動指導で、健康な生活をサポートします。"
      />

      <section className={styles.plans}>
        <div className={`${ui.container} ${styles.plansInner}`}>
          <p className={styles.policy}>
            筋肉や関節・神経・筋膜だけでなく、全身の組織を丁寧に触診し、あなたの身体だけの問題を探します。その場しのぎの対症療法は、一切行いません。
          </p>

          <div className={styles.notice}>
            <span className={styles.noticeBadge}>初回のみ</span>
            <p>
              施術前に30分のカウンセリングをおこないます。
              <b>料金はかかりません。</b>
            </p>
          </div>

          <div className={styles.cards}>
            {plans.map((p) => (
              <article key={p.name} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                  />
                </div>
                <div className={styles.cardBody}>
                  <div>
                    <p className={styles.target}>{p.target}</p>
                    <h2 className={styles.planName}>{p.name}</h2>
                  </div>
                  <dl className={styles.prices}>
                    {PRICE_COLUMNS.filter(({ key }) => p.prices[key]).map(
                      ({ key, label }) => (
                        <div key={key}>
                          <dt>{label}</dt>
                          <dd>
                            <b>{yen(p.prices[key])}</b>円
                          </dd>
                        </div>
                      )
                    )}
                  </dl>
                  <p className={styles.desc}>{p.desc}</p>
                  <a className={ui.primary} href={contact.reserveUrl}>
                    このプランで予約する
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.symptoms}>
            <h2 className={styles.subTitle}>症状改善プランの治療実績</h2>
            <ul>
              {symptoms.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={ui.soft}>
        <div className={`${ui.container} ${ui.stack}`}>
          <SectionHeading eyebrow="PRICE">料金一覧</SectionHeading>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">プラン</th>
                  {PRICE_COLUMNS.map(({ key, label }) => (
                    <th key={key} scope="col">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">{p.name}</th>
                    {PRICE_COLUMNS.map(({ key }) => (
                      <td key={key}>
                        {p.prices[key] ? (
                          `${yen(p.prices[key])}円`
                        ) : (
                          <span aria-label="なし">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.offers}>
            <Link className={styles.offer} href="/blog/coupon">
              <span>
                <span className={styles.offerLead}>続けて通う方に</span>
                <span className={styles.offerName}>回数券</span>
              </span>
              <span aria-hidden="true">›</span>
            </Link>
            <Link className={styles.offer} href="/blog/privilege">
              <span>
                <span className={styles.offerLead}>ご家族・ご友人と</span>
                <span className={styles.offerName}>紹介特典</span>
              </span>
              <span aria-hidden="true">›</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="どのプランか迷ったら、まずはご相談ください" />
    </>
  )
}
