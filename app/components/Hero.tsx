export default function Hero() {
  const badges = ['半年間毎週Zoom','全15回カリキュラム','全15回スキルアップ会','無期限サポート','質問・添削サポート','アーカイブ全配布']
  return (
    <section className="relative min-h-screen flex items-center bg-[#0c0c0c] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{background:'radial-gradient(ellipse, rgba(201,168,76,0.055) 0%, transparent 60%)'}}
        />
      </div>

      <div className="section-inner w-full py-32 md:py-48 text-center relative z-10">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#c9a84c] mb-8 opacity-80">
          Practical Trading Course
        </p>

        <h1 className="h1 mb-6 mx-auto max-w-3xl">
          感覚のトレードから卒業し、<br />
          <span className="gold-gradient">根拠を持って判断できる力を</span><br />
          身につける
        </h1>

        <p className="body-lead max-w-xl mx-auto mb-10 text-[#a89e92]">
          半年間、毎週Zoomで学びを深めながら、<br className="hidden sm:block" />
          <span className="text-[#f2ede6] font-medium">自分で相場を見て、自分で判断できる状態</span>を目指す実践型講座
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {badges.map(b => (
            <span key={b} className="badge-gold">{b}</span>
          ))}
        </div>

        {/* CTA ボタン：スマホでは縦並び・幅制限、PCでは横並び */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
          <a
            href="https://lin.ee/pHP0GSG"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta w-full sm:w-auto max-w-xs whitespace-nowrap"
          >
            個別面談に申し込む
          </a>
          <a
            href="#curriculum"
            className="btn-outline w-full sm:w-auto max-w-xs text-center whitespace-nowrap"
          >
            カリキュラムを見る →
          </a>
        </div>

        <p className="font-mono text-[10px] tracking-wider text-[#5c5650] mt-5">
          募集期間：4月末〜7月
        </p>
      </div>
    </section>
  )
}
