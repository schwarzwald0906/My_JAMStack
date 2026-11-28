import { siteMeta, contact } from 'lib/constants'

// Google に院の基本情報（名前・住所・営業時間・電話）を伝える構造化データ（JSON-LD）
// 地図の座標は、お客さんから共有された Google マップの「FluxusLocus」の位置
export const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: 'FLUXUS LOCUS（フラクサス ローカス）',
  description: siteMeta.siteDesc,
  url: siteMeta.siteUrl,
  image: new URL(siteMeta.siteImage.url, siteMeta.siteUrl).toString(),
  telephone: '+81-70-8351-6230',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
    addressRegion: '神奈川県',
    addressLocality: '横浜市中区',
    streetAddress: '太田町6丁目86 Opa Rivage 705',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 35.4493064,
    longitude: 139.634164,
  },
  hasMap: contact.mapUrl,
  // 水曜定休、ほかは 9:30〜20:00
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:30',
      closes: '20:00',
    },
  ],
  founder: { '@type': 'Person', name: '行之内真人', jobTitle: '理学療法士' },
  sameAs: [
    'https://www.instagram.com/gyo_fluxus/',
    'https://www.youtube.com/channel/UCgu-GRLA8aAkEirFmV-w8yA',
  ],
}
