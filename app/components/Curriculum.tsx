import Image from 'next/image'
export default function Curriculum() {
  return (
    <section id="curriculum" className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="section-inner">
        <div className="eyebrow">Curriculum</div>
        <h2 className="h2 mb-4"><span className="gold-gradient">カリキュラム</span></h2>
        <p className="body-base mb-10 max-w-xl">
          基礎から応用、そして実践まで順序立てて理解できるよう設計。テクニカル分析だけでなく、<span className="text-[#f2ede6] font-medium">資金管理・メンタル・実践添削まで含めて学べること</span>が特徴です。
        </p>
        <div className="img-frame max-w-2xl mx-auto mb-8">
          <Image src="/curriculum.png" alt="カリキュラム一覧" width={900} height={675} className="w-full h-auto block" />
        </div>
        <div className="quote-bar max-w-2xl mx-auto">
          <p className="body-base">
            基礎知識から、テクニカル分析、ローソク足、MTF分析、エリオット波動、資金管理、メンタル、実践分析・添削まで、<span className="text-[#f2ede6] font-medium">自分のトレードに落とし込める順番で学べる構成</span>になっています。
          </p>
        </div>
      </div>
    </section>
  )
}
