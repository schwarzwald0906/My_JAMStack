import ui from 'styles/ui.module.css'
import SectionHeading from './sectionHeading'

// 下層ページ冒頭の帯（大きな写真の代わり）
export default function PageIntro({ eyebrow, title, lead }) {
  return (
    <section className={ui.intro}>
      <div className={ui.introInner}>
        <SectionHeading eyebrow={eyebrow} as="h1" align="start" lead={lead}>
          {title}
        </SectionHeading>
      </div>
    </section>
  )
}
