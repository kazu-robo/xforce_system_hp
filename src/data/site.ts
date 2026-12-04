// サイト全体の設定・数値。数字や会社情報はここを書き換えるだけで全ページに反映されます。
// 「（仮）」「準備中」となっている箇所は素材受領後に差し替えてください。

export const site = {
  name: 'X Force',
  title: 'X Force｜中小企業のためのオーダーメイドシステム開発',
  description:
    'システム開発の“常識”を、ぶち壊す。X Forceは、中小・小規模事業者の課題に合わせたオリジナルシステムを、初期15万円〜・最短1ヶ月でお届けします。愛知県を中心に全国対応。',
  catchcopy: ['システム開発の', '“常識”を、', 'ぶち壊す。'],
  subcopy:
    '「大企業向け」「高い」「時間がかかる」——そんなオリジナルシステム開発のイメージを覆します。X Force は、御社の課題に合わせたシステムを、リーズナブルな価格で素早くお届けします。',
  area: '愛知県を中心に、オンラインで全国対応',

  // Google Analytics 4 の測定ID（例: 'G-XXXXXXXXXX'）。空のままなら計測タグは出力されません。
  gaId: '',
};

/** 料金・実績の数値（一元管理） */
export const numbers = {
  initialFrom: 15, // 初期開発 下限（万円・税別）
  monthlyFrom: 3, // 月額運用 下限（万円・税別）
  shortestMonths: 1, // 最短開発期間（ヶ月）
  juku: {
    employees: 4,
    initial: 90,
    monthly: 3,
    years: 3,
    saving: 800,
  },
};

export const jukuTotalCost = numbers.juku.initial + numbers.juku.monthly * 12 * numbers.juku.years; // 198
export const jukuRoi = Math.round((numbers.juku.saving / jukuTotalCost) * 10) / 10; // 4.0
export const jukuNet = numbers.juku.saving - jukuTotalCost; // 602

/** ヘッダー・フッターのナビゲーション */
export const nav = [
  { label: '選ばれる理由', href: '#reasons' },
  { label: '導入事例', href: '#cases' },
  { label: '料金', href: '#price' },
  { label: '流れ', href: '#flow' },
  { label: '担当者', href: '#staff' },
  { label: 'よくある質問', href: '#faq' },
];

/** 会社概要（素材待ち） */
export const company = [
  { label: '会社名', value: 'X Force' },
  { label: '代表者', value: '準備中' },
  { label: '所在地', value: '愛知県（詳細準備中）' },
  { label: '設立', value: '準備中' },
  { label: '事業内容', value: 'オーダーメイドの業務システム開発・運用保守' },
  { label: '対応エリア', value: '愛知県を中心に、オンラインで全国対応' },
  { label: 'お問い合わせ', value: '下記フォームよりお気軽にご連絡ください' },
];

/**
 * お問い合わせフォームの送信先。
 * - Google Apps Script の場合: デプロイしたウェブアプリのURL
 * - Formspree の場合: https://formspree.io/f/xxxxxxx
 * 空のままだと「準備中」のメッセージを表示します。
 */
export const contact = {
  formEndpoint: '',
};
