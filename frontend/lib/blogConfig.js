// ブログの設定（ブラウザ側の部品からも読む）

export const BLOG_LEAD = '理学療法士が、痛みの原因と身体の仕組みを解説します。'

// ブログ一覧の検索結果用の説明文（BLOG_LEAD は画面に出す短い文）
export const BLOG_DESC =
  '横浜・桜木町の整体 FLUXUS LOCUS のブログ。理学療法士が、腰痛や肩こりなど痛みの原因と身体の仕組みを解説します。'

// カテゴリー一覧の検索結果用の説明文
export const categoryDesc = (name) =>
  `${name}についての記事一覧。横浜・桜木町の整体 FLUXUS LOCUS の理学療法士が解説します。`

// ブログ一覧の 1 ページあたりの件数
export const POSTS_PER_PAGE = 12

// 一覧の絞り込みに出すカテゴリー（お客さんの要望でインナーマッスルのみ）
export const FILTER_CATEGORIES = [
  { slug: 'innermuscles', name: 'インナーマッスル' },
]
