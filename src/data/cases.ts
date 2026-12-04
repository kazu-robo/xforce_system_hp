// 導入事例。1件追加すると、トップの事例一覧と /cases/<slug>/ の詳細ページが自動で作られます。
// 顧客名は匿名表記にしてください。

export type CaseStudy = {
  slug: string;
  industry: string;
  client: string; // 匿名表記
  size: string;
  headline: string;
  lead: string;
  tags: string[];
  /** 素材待ちなど、内容が確定していない事例は true */
  draft?: boolean;
  before: string[];
  solution: { title: string; text: string }[];
  results: { label: string; value: string; note?: string }[];
  cost?: { initial: string; monthly: string };
  voice?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: 'juku',
    industry: '学習塾',
    client: '愛知県 学習塾 A社様',
    size: '社員4名',
    headline: '社員4名の学習塾で、3年間 800万円の経費削減。',
    lead: '生徒・講師の予約管理、出席管理、請求管理。毎日・毎月の手作業を、1つのオーダーメイドシステムでまとめて自動化しました。',
    tags: ['予約管理', '出席管理', '請求管理', '自動化'],
    before: [
      '生徒と講師の授業予約・振替の調整を、電話や紙・表計算ソフトで手作業で管理していた',
      '出席状況の記録と集計に毎日時間がかかっていた',
      '毎月の請求金額の計算・請求書づくりを手作業で行い、確認にも手間がかかっていた',
    ],
    solution: [
      { title: '予約管理', text: '生徒・講師の授業予約と振替を一元管理。空き状況がひと目でわかり、調整の手間を削減。' },
      { title: '出席管理', text: '出席の記録から集計までをシステム化。記録漏れや集計ミスを防止。' },
      { title: '請求管理の自動化', text: '受講実績から請求金額を自動計算。毎月の請求業務を大幅に省力化。' },
    ],
    results: [
      { label: '3年間の経費削減額', value: '800万円' },
      { label: '初期開発費用', value: '90万円' },
      { label: '月額運用費', value: '3万円' },
    ],
    cost: { initial: '90万円', monthly: '3万円' },
  },
  {
    slug: 'construction',
    industry: '建設業',
    client: '愛知県 建設業 B社様',
    size: '規模：準備中',
    headline: '建設業の現場業務を、自社専用のシステムで効率化。',
    lead: '建設業者様への導入事例です。詳しい内容は現在準備中です。',
    tags: ['建設業', '業務効率化'],
    draft: true,
    before: [],
    solution: [],
    results: [],
  },
];
