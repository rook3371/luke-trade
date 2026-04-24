export default function ForWho() {
  const yes = ['独学に限界を感じている方','感覚ではなく根拠あるトレードをしたい方','手法を増やす前に土台を整えたい方','資金管理やメンタルまでしっかり学びたい方','学ぶだけで終わらず、実践に落とし込みたい方','継続して成長したい方']
  const no  = ['楽してすぐ稼げる方法だけを求めている方','自分で考えたり実践したりする意思がない方','一発逆転だけを狙いたい方','学びを継続する気がない方']
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">For Who</div>
        <h2 className="h2 mb-12">向いている方・<span className="gold-gradient">向いていない方</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-gold">
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#c9a84c] mb-6">✦ こんな方に向いています</p>
            <ul className="space-y-3">
              {yes.map(item => (
                <li key={item} className="flex items-start gap-3 body-base border-b border-[rgba(255,255,255,0.05)] pb-3 last:border-0 last:pb-0">
                  <span className="text-[#c9a84c] text-xs mt-1 flex-shrink-0">—</span>{item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-base">
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#5c5650] mb-6">✕ 向いていない方</p>
            <ul className="space-y-3">
              {no.map(item => (
                <li key={item} className="flex items-start gap-3 text-[#5c5650] text-sm border-b border-[rgba(255,255,255,0.04)] pb-3 last:border-0 last:pb-0">
                  <span className="text-xs mt-1 flex-shrink-0">—</span>{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
