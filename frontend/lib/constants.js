export const siteMeta = {
  siteTitle:
    '横浜 桜木町 馬車道 整体 FLUXUS LOCUS(フラクサス ローカス) 理学療法士 行之内真人',
  siteDesc:
    '桜木町・馬車道から徒歩5分の整体院 FLUXUS LOCUS。理学療法士 行之内真人が提供する個別施術で、腰痛・肩こり・スポーツ障害を根本から改善します',
  siteUrl: 'https://fluxus-locus.link/',
  siteLang: 'ja',
  siteLocale: 'ja_JP',
  siteType: 'website',
  siteName: 'FLUXUS LOCUS',
  siteIcon: '/favicon.png',
  // 共有したときの画像（scripts/optimize-images.mjs で TOP の写真から作る）
  siteImage: { url: '/images/ogp.jpg', width: '1200', height: '630' },
}

export const eyecatchLocal = {
  url: '/eyecatch.jpg',
  width: 1920,
  height: 1280,
}

// 予約・連絡先（ヘッダー・予約の帯・スマホ下部のボタンで共通）
export const contact = {
  reserveUrl: 'https://fluxus-locus.net/pcreserve.php',
  tel: '070-8351-6230',
  telHref: 'tel:07083516230',
  hours: '9:30〜20:00',
  holiday: '水曜日',
  address: '神奈川県横浜市中区太田町6丁目86 Opa Rivage 705',
  // Google マップの「FluxusLocus」（お客さんから共有されたリンク）
  mapUrl: 'https://maps.app.goo.gl/CYaNPaRLWu2HzfQW9',
  // アクセスページに埋め込む地図（API キー不要の埋め込み URL）
  mapEmbedUrl:
    'https://maps.google.com/maps?q=FluxusLocus&ll=35.4493064,139.634164&z=17&hl=ja&output=embed',
}
