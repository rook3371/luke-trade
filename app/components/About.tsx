export default function About() {
  return (
    <section className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="section-inner">
        <div className="eyebrow">About the Course</div>
        <h2 className="h2 mb-8"><span className="gold-gradient">ルークトレード講座</span>とは</h2>
        <div className="max-w-2xl">
          <p className="body-lead mb-6">
            ルークトレード講座は、<span className="text-[#f2ede6] font-medium">半年間毎週Zoomで学びを深めていく実践型講座</span>です。
          </p>
          <p className="body-base mb-6">
            全15回のカリキュラムで体系的に学び、全15回のスキルアップ会で理解と実践力を深めます。半年間で合計30回のZoom機会があり、<span className="text-[#f2ede6] font-medium">継続して力を定着させていける環境</span>を整えています。
          </p>
        </div>
        <div className="grid grid-cols-3 gap-px bg-[rgba(201,168,76,0.15)] border border-[rgba(201,168,76,0.15)] mt-10">
          {[
            { num: '30', unit: '回', label: 'Zoom機会（半年間）' },
            { num: '15', unit: '回', label: 'カリキュラム授業' },
            { num: '15', unit: '回', label: 'スキルアップ会' },
          ].map(s => (
            <div key={s.label} className="bg-[#0c0c0c] py-8 text-center">
              <p className="font-display font-light text-5xl md:text-6xl text-[#f2ede6] leading-none">
                {s.num}<span className="text-2xl text-[#c9a84c]">{s.unit}</span>
              </p>
              <p className="font-mono text-[10px] tracking-wider text-[#5c5650] uppercase mt-2">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="quote-bar mt-8">
          <p className="body-base">
            <span className="text-[#f2ede6] font-medium">15回のカリキュラムで体系的に学び、15回のスキルアップ会で理解を深める。</span>さらに、質問・添削、アーカイブ、ボイスチャット、アウトプット環境まで含めて、実践に落とし込みやすい形で設計しています。
          </p>
        </div>
      </div>
    </section>
  )
}
