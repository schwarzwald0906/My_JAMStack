import Image from 'next/image'
import Link from 'next/link'
import ui from 'styles/ui.module.css'
import styles from 'styles/index.module.css'
import Meta from 'components/templates/meta'
import SectionHeading from 'components/ui/sectionHeading'
import CtaBand from 'components/ui/ctaBand'
import TopPageFigure from 'components/oraganism/topPageFigure'
import { contact } from 'lib/constants'

import homeEyeCatch from 'public/images/topPage/home-eyecatch.webp'
import profileImage from 'public/images/topPage/profile.webp'
import customer1 from 'public/images/topPage/customer1.webp'
import customer2 from 'public/images/topPage/customer2.webp'
import customer3 from 'public/images/topPage/customer3.webp'
import customer4 from 'public/images/topPage/customer4.webp'
import cureStep2 from 'public/images/topPage/cure-step2.webp'
import cureStep3 from 'public/images/topPage/cure-step3.webp'
import cureStep4 from 'public/images/topPage/cure-step4.webp'
import cureStep5 from 'public/images/topPage/cure-step5.webp'

const worries = [
  '肩こり・腰痛がどこに行っても良くならない',
  '痛み止めやその場しのぎのマッサージはもう嫌だ',
  '痛み・しびれから歩くのも生活するのもつらい',
  '趣味の登山などを腰や膝の痛みで諦めている',
  'スポーツを本格的にやるとケガばかりする',
  '理想的なイメージで身体が動かない',
  'そもそもなぜ痛いのか、誰も教えてくれない',
]

const voices = [customer1, customer2, customer3, customer4]

const steps = [
  {
    image: cureStep2,
    alt: 'カウンセリングでお話を伺っている様子',
    title: 'カウンセリング',
    text: '生活習慣やこれまでのケガ・負担から、不調の原因を分析します。',
  },
  {
    image: cureStep3,
    alt: '座った姿勢で肩まわりを触診している様子',
    title: '触診',
    text: '血管や神経など身体の深部まで触れて、原因の部位を特定します。',
  },
  {
    image: cureStep4,
    alt: '施術台で施術している様子',
    title: '施術',
    text: '原因の部位を調整します。その場で変化を実感できます。',
  },
  {
    image: cureStep5,
    alt: '今後の計画を説明している様子',
    title: '今後の説明（希望者のみ）',
    text: '必要な施術と期間の目安を、ご希望の方にご説明します。',
  },
]

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7 12l3.5 3.5L17 9" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <Meta />

      <section className={ui.heroTall}>
        <div className={ui.heroText}>
          <div className={ui.heroTextInner}>
            <p className={ui.place}>横浜・桜木町駅 徒歩5分の整体院</p>
            <h1 className={ui.catch}>
              本気で治したい方のみ、
              <br />
              お越しください
            </h1>
            <p className={styles.heroLead}>
              <b>理学療法士</b>の私が施術します。
              <br />
              完治するまで、必ずお付きあいします。
            </p>
            <p className={ui.name}>理学療法士　行之内 真人</p>
            <div className={ui.buttons}>
              <a className={ui.primary} href={contact.reserveUrl}>
                WEB予約する
              </a>
              <a className={`${ui.secondary} ${styles.pcOnly}`} href="#flow">
                施術の流れを見る
              </a>
            </div>
          </div>
        </div>
        <div className={ui.heroImage}>
          <Image
            src={homeEyeCatch}
            alt="カウンセリングでお客様の話を聞く理学療法士"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            style={{ objectPosition: '62% 30%' }}
          />
        </div>
      </section>

      <section className={ui.section}>
        <div className={`${ui.container} ${ui.stack}`}>
          <SectionHeading eyebrow="PROBLEM">
            このようなお悩みはありませんか？
          </SectionHeading>
          <ul className={styles.worries}>
            {worries.map((w) => (
              <li key={w}>
                <CheckIcon />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.message}>
        <p className={ui.narrow}>
          当院では、アメリカの整体医学を取り入れ、
          <br className={styles.pcOnly} />
          徹底した根本治療で身体機能の回復・改善を促します。
          <br />
          <b>その場しのぎの対症療法は、一切行いません。</b>
        </p>
      </section>

      <section className={ui.section}>
        <div className={`${ui.container} ${styles.features}`}>
          <SectionHeading eyebrow="FOR YOU">
            こんな方が通われています
          </SectionHeading>

          <article className={styles.feature}>
            <div className={styles.featureText}>
              <h3 className={styles.featureTitle}>
                <span className={ui.number}>1</span>
                他院では痛みが完治しなかった方
              </h3>
              <p>
                痛みの多くは、神経系やインナーマッスルの不調から起きています。一般的な施術では、身体の歪みを整えるところまでで終わってしまいます。
              </p>
              <p>
                当院では入念な触診で神経系やインナーマッスルにアプローチし、痛みを原因から取り除きます。
              </p>
            </div>
            <TopPageFigure />
          </article>

          <article className={styles.featureSplit}>
            <div className={styles.featureText}>
              <h3 className={styles.featureTitle}>
                <span className={ui.number}>2</span>
                身体のパフォーマンスを向上させたい方
              </h3>
              <p>
                インナーマッスルを正しく鍛える方法は、ほとんど知られていません。使えないままにしておくと、腰痛やむち打ちなどの歪みにつながります。
              </p>
              <p>当院独自のアプローチで、歪みが出にくい身体をつくります。</p>
            </div>
            <div className={styles.stat}>
              <span>全身の筋肉 約200種のうち</span>
              <span>インナーマッスルは</span>
              <strong>
                101<small>種</small>
              </strong>
            </div>
          </article>
        </div>
      </section>

      <section className={ui.soft}>
        <div className={`${ui.container} ${ui.stack}`}>
          <SectionHeading eyebrow="VOICE">
            FLUXUS LOCUS で<br className={styles.spOnly} />
            人生が変わったお客様
          </SectionHeading>
          <ul className={styles.voices}>
            {voices.map((src, i) => (
              <li key={i}>
                <Image
                  src={src}
                  alt={`お客様の声（手書きの感想ボードを持ったお客様と院長）${
                    i + 1
                  }`}
                  sizes="(min-width: 768px) 270px, 50vw"
                  placeholder="blur"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={ui.section}>
        <div className={`${ui.container} ${styles.profile}`}>
          <div className={styles.profileImage}>
            <Image
              src={profileImage}
              alt="理学療法士 行之内真人"
              sizes="(min-width: 768px) 300px, 120px"
              placeholder="blur"
            />
          </div>
          <div className={styles.profileText}>
            <span className={ui.eyebrow} aria-hidden="true">
              PROFILE
            </span>
            <blockquote className={styles.quote}>
              「体重をかけても痛くないんです！
              <br className={styles.pcOnly} />
              こんな経験は初めてです！」
            </blockquote>
            <p>
              劇的に症状が改善した患者さんのこの一言が、当院を開くきっかけになりました。努力している人の役に立ちたい。その思いで世界中の医学を学び、開業しました。
            </p>
            <p className={styles.profileName}>
              <span>理学療法士</span>行之内 真人
            </p>
            <Link
              className={`${ui.secondary} ${styles.profileLink}`}
              href="/about"
            >
              療法士紹介を読む
            </Link>
          </div>
        </div>
      </section>

      <section className={ui.soft} id="flow">
        <div className={`${ui.container} ${ui.stack}`}>
          <SectionHeading eyebrow="FLOW">施術の流れ</SectionHeading>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <div className={styles.stepImage}>
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 270px, 112px"
                  />
                </div>
                <div className={styles.stepBody}>
                  <span className={styles.stepNo}>
                    STEP {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
