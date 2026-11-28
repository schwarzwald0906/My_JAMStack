export const siteMeta = {
  siteName: 'FLUXUS LOCUS',
  siteAltName: 'フラクサス ローカス',
  // TOP のタイトル（検索結果に出る）。地名＋業種、院名、強みの順
  siteTitle:
    '横浜・桜木町の整体 FLUXUS LOCUS（フラクサス ローカス）｜理学療法士の施術',
  // TOP 以外のページで「ページ名｜」の後ろに付ける短い形
  siteTitleShort: 'FLUXUS LOCUS 横浜・桜木町の整体',
  siteDesc:
    '横浜・桜木町駅から徒歩5分、馬車道駅からも歩ける整体院 FLUXUS LOCUS（フラクサス ローカス）。理学療法士 行之内真人が、腰痛・肩こり・スポーツ障害の原因を分析し、根本から改善する個別施術を行います。',
  siteUrl: 'https://fluxus-locus.link/',
  siteLang: 'ja',
  siteLocale: 'ja_JP',
  siteType: 'website',
  siteIcon: '/favicon.png',
  // SNS でシェアされたときの画像（scripts/optimize-images.mjs で生成）
  ogImage: { url: '/og-image.jpg', width: 1200, height: 630 },
  // ブログの著者・院の創業者として構造化データに出す
  owner: { name: '行之内真人', jobTitle: '理学療法士' },
}

// アイキャッチの無いブログ記事に使う画像
export const eyecatchLocal = siteMeta.ogImage

// 予約・連絡先（ヘッダー・予約の帯・スマホ下部のボタンで共通）
export const contact = {
  reserveUrl: 'https://fluxus-locus.net/pcreserve.php',
  tel: '070-8351-6230',
  telHref: 'tel:07083516230',
  hours: '9:30〜20:00',
  holiday: '水曜日',
  address: '神奈川県横浜市中区太田町6丁目86 Opa Rivage 705',
  // 構造化データ用に分けた住所（address と同じ内容。郵便番号は未確認のため入れていない）
  addressParts: {
    region: '神奈川県',
    locality: '横浜市中区',
    street: '太田町6丁目86 Opa Rivage 705',
  },
  // 構造化データ用の営業時間（hours / holiday と同じ内容）
  openingHours: { opens: '09:30', closes: '20:00', closedDays: ['Wednesday'] },
  // 地図の位置（mapEmbedUrl の ll と同じ）
  geo: { lat: 35.4493064, lng: 139.634164 },
  // Google マップの「FluxusLocus」（お客さんから共有されたリンク）
  mapUrl: 'https://maps.app.goo.gl/CYaNPaRLWu2HzfQW9',
  // アクセスページに埋め込む地図（API キー不要の埋め込み URL）
  mapEmbedUrl:
    'https://maps.google.com/maps?q=FluxusLocus&ll=35.4493064,139.634164&z=17&hl=ja&output=embed',
}
