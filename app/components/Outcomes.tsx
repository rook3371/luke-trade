export default function Outcomes() {
  const items = [
    { num:'01', title:'環境認識力', desc:'相場の環境認識を自分で整理し、方向性を定める力' },
    { num:'02', title:'判断の根拠', desc:'エントリーと見送りの判断に確かな根拠を持てる力' },
    { num:'03', title:'シナリオ思考', desc:'感覚ではなく、シナリオベースでトレードする思考力' },
    { num:'04', title:'資金管理', desc:'資金管理・リスク管理を通して生き残り続ける力' },
    { num:'05', title:'メンタルの土台', desc:'感情や焦りに振り回されにくい、安定した判断の基盤' },
    { num:'06', title:'継続できる環境', desc:'一人で孤立せず、学び続けられるコミュニティ環境' },
  ]
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">What You'll Gain</div>
        <h2 className="h2 mb-4">この講座で<span className="gold-gradient">得られるもの</span></h2>
        <p className="body-base mb-12 max-w-xl">一時的に勝つことではなく、<span className="text-[#f2ede6] font-medium">継続して積み上げられるトレーダーになること</span>を目指します。</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item.num} className="card-base group">
              <p className="font-display font-light text-5xl text-[rgba(201,168,76,0.15)] leading-none mb-4 group-hover:text-[rgba(201,168,76,0.25)] transition-colors">{item.num}</p>
              <h3 className="h3 mb-2">{item.title}</h3>
              <p className="body-base text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
