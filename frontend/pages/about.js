import Image from 'next/image'
import ui from 'styles/ui.module.css'
import styles from 'styles/about.module.css'
import Meta from 'components/templates/meta'
import SectionHeading from 'components/ui/sectionHeading'
import CtaBand from 'components/ui/ctaBand'

import aboutEyeCatch from 'public/images/about/about-eyecatch.webp'
import about1 from 'public/images/about/about1.webp'
import about2 from 'public/images/about/about2.webp'
import about3 from 'public/images/about/about3.webp'
import about4 from 'public/images/about/about4.webp'

const chapters = [
  {
    image: about1,
    alt: '夕日の中でバスケットボールのシュートを打つ人',
    title: '幼少期',
    before:
      '私は小学校3年生の時、バスケを始めました。周りには多くの友人がスポーツ障害を抱えていた中、私も中学校の頃に膝や腰を痛め、治療を繰り返す生活を送っていました。',
    quote:
      '努力しているのに、痛みやケガに悩まされて成果が出せない。治そうとしているのに上手くいかない。',
    after:
      'そんな友人たちの姿を見て、理学療法士になる夢を抱くようになりました。',
  },
  {
    image: about2,
    alt: 'リハビリ病院の訓練室',
    title: 'リハビリ病院で働く',
    before:
      'その後、私は専門病院で理学療法士として働き始めます。しかし、同じ治療でも効果が出る人と出ない人がいることに気づきました。私自身も、治療をしてもすぐに元に戻ってしまうような気休め的な治療に疑問を持ちました。',
    quote: 'このままでは、苦しんでいる人たちを助けることはできない。',
  },
  {
    image: about3,
    alt: '施術台の上で脚を施術している様子',
    title: '転機',
    before:
      'そこで私は、身体をもっと細かく把握するための技術を磨くことを決意します。転機となったのが、とある患者さんでした。O脚で5年以上苦しみ、手術も勧められていたのですが、積み上げた知見をもとに、施術を試みました。その時の患者さんの顔は、今でも忘れられません。',
    quote: '体重をかけても痛くないです！こんな体験初めてです！',
  },
  {
    image: about4,
    alt: 'FLUXUS LOCUS の施術室',
    title: '開業へ',
    before: '喜びを共有する一方で、こんな思いも芽生えました。',
    quote:
      'もっと早く適切なサポートができていたら、病院に行く必要などなかったのではないか。',
    after:
      '身体を守るために本当に有効な方法を広めていきたい。胸に去来する思いを実現させるため、2021年にFLUXUS LOCUSを開業しました。',
  },
]

export default function About() {
  return (
    <>
      <Meta
        pageTitle="理学療法士 行之内真人について"
        pageDesc="横浜・桜木町の整体 FLUXUS LOCUS について。理学療法士 行之内真人が、根本治療で「100年先まで動ける体」を目指す理由と創業のストーリーをご紹介します。"
      />

      <section className={ui.heroShort}>
        <div className={ui.heroText}>
          <div className={ui.heroTextInner}>
            <span className={ui.eyebrow} aria-hidden="true">
              VISION
            </span>
            <h1 className={ui.pageTitle}>
              根本治療で、
              <br />
              100年先まで動ける体へ
            </h1>
            <p className={ui.name}>FLUXUS LOCUS 理学療法士　行之内 真人</p>
          </div>
        </div>
        <div className={ui.heroImage}>
          <Image
            src={aboutEyeCatch}
            alt="FLUXUS LOCUS の院内"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className={ui.section}>
        <div className={`${ui.container} ${ui.stack} ${styles.story}`}>
          <SectionHeading eyebrow="STORY">創業ストーリー</SectionHeading>
          <ol className={styles.timeline}>
            {chapters.map((c, i) => (
              <li key={c.title} className={styles.chapter}>
                <span className={styles.dot} aria-hidden="true">
                  {i + 1}
                </span>
                <div className={styles.image}>
                  <Image
                    src={c.image}
                    alt={c.alt}
                    sizes="(min-width: 768px) 360px, 100vw"
                    placeholder="blur"
                  />
                </div>
                <div className={styles.body}>
                  <h3 className={styles.chapterTitle}>{c.title}</h3>
                  <p>{c.before}</p>
                  <blockquote className={styles.quote}>
                    <p>{c.quote}</p>
                  </blockquote>
                  {c.after && <p>{c.after}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand secondary="plan" />
    </>
  )
}
