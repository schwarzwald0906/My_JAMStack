import ui from 'styles/ui.module.css'

// 英字の小見出し（eyebrow）と日本語の見出しの組み合わせ
export default function SectionHeading({
  eyebrow,
  children,
  as: Tag = 'h2',
  align = 'center',
  lead,
}) {
  return (
    <div className={align === 'start' ? ui.headingStart : ui.heading}>
      {eyebrow && (
        <span className={ui.eyebrow} aria-hidden="true">
          {eyebrow}
        </span>
      )}
      <Tag className={Tag === 'h1' ? ui.pageTitle : ui.title}>{children}</Tag>
      {lead && <p className={ui.lead}>{lead}</p>}
    </div>
  )
}
