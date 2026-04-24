export default function Pricing() {
  const features = [
    '全15回のカリキュラム',
    '全15回のスキルアップ会',
    '参加後の講座アーカイブ全配布',
    'いつでも質問・添削受付',
    '朝・夜ボイスチャット会',
    '分析発信アウトプット環境',
    '定期オフ会開催',
    '無期限サポート',
  ]
  return (
    <section className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="section-inner">
        <div className="eyebrow">Pricing</div>
        <h2 className="h2 mb-10"><span className="gold-gradient">受講料</span></h2>
        <div className="card-gold max-w-2xl mx-auto">
          {/* 講座内容 */}
          <div className="border-b border-[rgba(201,168,76,0.2)] pb-8 mb-8">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5c5650] mb-5">講座内容</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
              {features.map(f => (
                <div key={f} className="flex items-center gap-3 body-base text-sm py-2.5 border-b border-[rgba(255,255,255,0.04)]">
                  <span className="text-[#c9a84c] font-mono text-xs flex-shrink-0">—</span>{f}
                </div>
              ))}
            </div>
          </div>
          {/* 受講料 */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(201,168,76,0.2)] pb-8 mb-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5c5650] mb-2">受講料（税込・買い切り）</p>
              <p className="font-display font-light text-6xl md:text-7xl text-[#f2ede6] leading-none">
                <sup className="text-2xl text-[#c9a84c] align-super">¥</sup>330,000
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="badge-gold">無期限サポート付き</span>
              <span className="badge-gold">買い切り</span>
            </div>
          </div>
          {/* CTA */}
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5c5650] mb-5">募集期間：4月末〜7月</p>
            <a href="https://lin.ee/pHP0GSG" target="_blank" rel="noopener noreferrer" className="btn-cta block w-full text-center">
              公式LINEから個別面談に申し込む
            </a>
            <p className="body-base text-[11px] text-[#5c5650] mt-4">まずは公式LINEからお気軽にご連絡ください</p>
          </div>
        </div>
      </div>
    </section>
  )
}
