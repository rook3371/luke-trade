'use client'
import { useState } from 'react'

const faqs = [
  { q:'初心者でも参加できますか？', a:'はい。基礎から順序立てて進めていくため、初心者の方でも参加できます。トレード経験ゼロの方も多く参加されています。' },
  { q:'すでにトレード経験がありますが、意味はありますか？', a:'あります。自己流で曖昧になっている部分を整理し、再現性や資金管理を高めたい方にも非常に向いています。' },
  { q:'リアルタイム参加が難しい場合でも大丈夫ですか？', a:'大丈夫です。参加後の講座アーカイブは全配布されるため、自分のペースで復習しながら学べます。' },
  { q:'質問はいつでもできますか？', a:'はい。いつでも質問・添削を受け付けています。実践中に生まれた疑問もその都度対応します。' },
  { q:'講義以外のサポートはありますか？', a:'あります。朝・夜ボイスチャット会、アウトプット環境、定期オフ会など、継続して学びやすい環境を整えています。' },
  { q:'申込み後はどうなりますか？', a:'公式LINEよりご連絡いただき、個人面談を行います。参加確定の方へ個別で振込先をご案内し、入金確認後に講座参加が確定します。' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
        <div className="eyebrow">FAQ</div>
        <h2 className="h2 mb-12">よくある<span className="gold-gradient">ご質問</span></h2>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[rgba(201,168,76,0.2)] bg-[#111111] overflow-hidden transition-all duration-200 hover:border-[rgba(201,168,76,0.4)]"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-6 px-7 py-6 text-left group"
              >
                <span className="font-serif font-semibold text-base md:text-lg text-[#f2ede6] group-hover:text-[#e8c97a] transition-colors leading-snug">
                  {faq.q}
                </span>
                <span
                  className="text-[#c9a84c] text-2xl flex-shrink-0 transition-transform duration-300 leading-none"
                  style={{ transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  +
                </span>
              </button>

              {/* Answer */}
              <div
                className="overflow-hidden transition-all duration-350"
                style={{ maxHeight: open === i ? '400px' : '0px', transition: 'max-height 0.35s ease' }}
              >
                <div className="px-7 pb-6 border-t border-[rgba(201,168,76,0.12)]">
                  <p className="body-base text-[15px] text-[#a89e92] pt-5 leading-loose">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
