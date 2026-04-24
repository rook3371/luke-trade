import Image from 'next/image'
export default function Overview() {
  const rows = [
    { label:'講座名',    val:'ルークトレード講座', sub:'' },
    { label:'期間',      val:'無期限', sub:'最初の半年間：毎週Zoom ／ 以降：月一Zoom' },
    { label:'開催形式',  val:'Zoom（オンライン）', sub:'アーカイブ全配布あり' },
    { label:'内容',      val:'カリキュラム15回＋スキルアップ会15回', sub:'合計30回のZoom機会' },
    { label:'受講料',    val:'¥330,000（税込）', sub:'無期限サポート付き・買い切り' },
    { label:'募集時期',  val:'4月末〜7月', sub:'' },
  ]
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">Course Overview</div>
        <h2 className="h2 mb-10"><span className="gold-gradient">講座概要</span></h2>
        <div className="img-frame max-w-2xl mx-auto mb-10">
          <Image src="/course-overview.png" alt="講座概要" width={1200} height={675} className="w-full h-auto block" />
        </div>
        <div className="divide-y divide-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)]">
          {rows.map(r => (
            <div key={r.label} className="flex flex-col sm:flex-row bg-[#161616] hover:bg-[#191919] transition-colors">
              <div className="sm:w-36 px-6 py-4 flex items-center flex-shrink-0">
                <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#c9a84c]">{r.label}</span>
              </div>
              <div className="flex-1 px-6 py-4 border-t border-[rgba(255,255,255,0.04)] sm:border-t-0 sm:border-l sm:border-[rgba(255,255,255,0.06)]">
                <p className="body-base font-medium text-[#f2ede6]">{r.val}</p>
                {r.sub && <p className="font-mono text-[11px] text-[#5c5650] mt-0.5">{r.sub}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
