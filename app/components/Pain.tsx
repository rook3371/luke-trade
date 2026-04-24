export default function Pain() {
  const items = [
    '感覚でエントリーしてしまい、再現性がない',
    'テクニカルを学んでも、実際の相場で使いこなせない',
    '勝てる日と負ける日の差が大きい',
    'ロット管理・資金管理で崩れてしまう',
    '何を学べばいいのか分からず、情報収集ばかり増えている',
    '一人だと継続できず、学びが定着しない',
    'メンタルや判断のブレが利益を削っている',
    '独学に限界を感じているが、何から始めればいいか不明',
  ]
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">Pain Points</div>
        <h2 className="h2 mb-4">こんなお悩みは<br /><span className="gold-gradient">ありませんか？</span></h2>
        <p className="body-base mb-12 max-w-xl">トレードで結果が出ない原因の多くは、才能ではなく<span className="text-[#f2ede6] font-medium">「判断の土台がつながっていないこと」</span>にあります。</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
          {items.map(item => (
            <div key={item} className="flex items-start gap-4 card-base">
              <span className="text-[#c9a84c] font-mono text-[10px] mt-1 flex-shrink-0">◆</span>
              <p className="body-base leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
        <div className="quote-bar">
          <p className="body-base">
            この講座では、手法を増やすことではなく、<span className="text-[#f2ede6] font-medium">相場の見方・判断の仕方・資金の守り方・継続できる環境</span>まで含めて整えていきます。
          </p>
        </div>
      </div>
    </section>
  )
}
