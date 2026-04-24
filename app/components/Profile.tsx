import Image from 'next/image'
export default function Profile() {
  return (
    <section className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="w-full max-w-5xl mx-auto px-6 md:px-10">
        <div className="eyebrow">Instructor</div>
        <h2 className="h2 mb-12">講師<span className="gold-gradient">プロフィール</span></h2>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-14 items-start">

          {/* ── 左：画像カード ── */}
          <div className="w-full max-w-[320px] mx-auto lg:mx-0">
            <div className="rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.3)] bg-[#111111]">
              <div className="relative w-full h-[300px] md:h-[340px]">
                <Image
                  src="/instructor.jpg"
                  alt="ルーク"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="text-center py-5 px-4 border-t border-[rgba(201,168,76,0.25)]">
                <p className="font-serif font-bold text-xl text-[#f2ede6] tracking-wide">ルーク</p>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#c9a84c] mt-1.5">
                  Luke — Instructor
                </p>
              </div>
            </div>
          </div>

          {/* ── 右：説明文・実績・メッセージ ── */}
          <div>
            <p className="body-lead mb-8 leading-loose">
              テクニカル分析を軸に、短期から長期まで複数銘柄の相場分析を発信。手法だけでなく、
              <span className="text-[#f2ede6] font-medium">判断の土台・思考・継続の仕組みまで含めた指導</span>
              を行っています。
            </p>

            {/* 実績リスト */}
            <div className="space-y-3 mb-8">
              {[
                { icon: '📈', text: '23歳時点で元手10万円から2,000万円を達成' },
                { icon: '🌏', text: '14歳頃から心理学を学ぶため海外へ渡航を続ける' },
                { icon: '🏆', text: '講座生から実績者を続々と輩出' },
              ].map((a) => (
                <div
                  key={a.text}
                  className="flex items-center gap-4 rounded-xl border border-[rgba(201,168,76,0.25)] bg-[#141414] py-3.5 px-5 hover:border-[rgba(201,168,76,0.45)] transition-colors"
                >
                  <span className="text-xl flex-shrink-0">{a.icon}</span>
                  <span className="body-base font-medium text-[#f2ede6]">{a.text}</span>
                </div>
              ))}
            </div>

            {/* メッセージボックス */}
            <div className="rounded-xl border-l-4 border-[#c9a84c] bg-[rgba(201,168,76,0.07)] px-6 py-5">
              <p className="body-base leading-loose">
                <span className="gold-gradient font-bold text-[18px] block mb-2">「決断が現実を創る」</span>
                自分で相場を見て、自分で判断し、
                <span className="text-[#f2ede6] font-medium">自分の人生の舵取りを取り戻す力</span>
                を伝えることが、この講座の本質です。
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
