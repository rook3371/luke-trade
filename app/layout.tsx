import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ルークトレード講座 | 感覚のトレードから卒業する',
  description: '半年間毎週Zoomで学ぶ実践型トレード講座。全15回カリキュラム＋全15回スキルアップ会。暗号通貨・FX・ゴールド先物のテクニカル分析を体系的に習得。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
