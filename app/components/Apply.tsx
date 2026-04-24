export default function Apply() {
  return (
    <section id="apply" className="py-28 md:py-40 bg-[#111111] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{background:'radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 65%)'}} />
      </div>
      <div className="section-inner text-center relative z-10">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#c9a84c] mb-6">Apply Now</p>
        <h2 className="h1 mb-6 max-w-xl mx-auto">
          感覚のトレードから、<br />
          <span className="gold-gradient">今日、卒業する。</span>
        </h2>
        <p className="body-lead max-w-lg mx-auto mb-4 text-[#a89e92]">
          トレードで結果が安定しないとき、多くの人は新しい手法を探しにいきます。
        </p>
        <p className="body-lead max-w-lg mx-auto mb-12 text-[#a89e92]">
          でも、本当に必要なのは、<span className="text-[#f2ede6] font-medium">相場の見方・判断の仕方・資金の守り方という土台を整えること</span>です。
        </p>
        <a href="https://lin.ee/pHP0GSG" target="_blank" rel="noopener noreferrer" className="btn-cta text-[17px] px-16 py-5">
          公式LINEから個別面談に申し込む
        </a>
        <p className="font-mono text-[10px] tracking-wider text-[#5c5650] mt-5">
          募集期間：4月末〜7月 ／ 受講料：¥330,000（税込）
        </p>
        <div className="card-base max-w-md mx-auto mt-12 text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c9a84c] mb-2">お問い合わせ</p>
          <p className="body-base text-sm mb-4">ご不明な点がございましたら、公式LINEよりお気軽にメッセージください。</p>
          <a href="https://lin.ee/pHP0GSG" target="_blank" rel="noopener noreferrer" className="btn-outline">
            公式LINEはこちら →
          </a>
        </div>
      </div>
    </section>
  )
}
