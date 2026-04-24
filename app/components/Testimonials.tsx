import Image from 'next/image'
const voices = [
  { src:'/voice6.jpg', summary:'2月+10万、3月+24万円で講座代ペイ', name:'受講生 A さん', role:'初心者から参加 / FX・暗号通貨' },
  { src:'/voice7.jpg', summary:'余裕で講座費用をペイ。最高の学びの場', name:'受講生 B さん', role:'スキルアップ目的' },
  { src:'/voice5.jpg', summary:'直近3ヶ月間、継続してプラス収支を達成', name:'受講生 C さん', role:'資金管理改善 / ゴールド' },
  { src:'/voice4.jpg', summary:'スキル・メンタル・アーカイブ全て良かった', name:'受講生 D さん', role:'テクニカル強化' },
  { src:'/voice3.jpg', summary:'メンタル関連がトレード勝敗の要だと気づいた', name:'受講生 E さん', role:'副業トレーダー' },
  { src:'/voice2.jpg', summary:'メンタル講座が人生の起爆剤になりました', name:'受講生 F さん', role:'メンタル面で変化' },
  { src:'/voice1.jpg', summary:'テクニカルの知識がつき自分の変化を実感', name:'受講生 G さん', role:'初心者から参加' },
]
export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#0c0c0c]">
      <div className="section-inner">
        <div className="eyebrow">Testimonials</div>
        <h2 className="h2 mb-4">受講生<span className="gold-gradient">実績・声</span></h2>
        <p className="body-base mb-12 max-w-xl">一発の偶然ではなく、<span className="text-[#f2ede6] font-medium">根拠を持って積み上げられる状態に変わっていくこと</span>を大切にしています。</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
          {voices.map((v,i) => (
            <div key={i} className="card-base overflow-hidden">
              <div className="img-frame mb-4">
                <Image src={v.src} alt={v.summary} width={800} height={600} className="w-full h-auto block max-h-64 object-cover object-top" />
              </div>
              <p className="text-[#f2ede6] font-medium text-sm mb-1">「{v.summary}」</p>
              <p className="font-mono text-[10px] tracking-wider text-[#c9a84c]">{v.name}</p>
              <p className="font-mono text-[10px] text-[#5c5650]">{v.role}</p>
            </div>
          ))}
        </div>
        <div className="max-w-2xl mx-auto">
          <p className="eyebrow justify-center">受講生実績 対談動画</p>
          <div className="img-frame" style={{paddingBottom:'56.25%', position:'relative', height:0}}>
            <iframe
              src="https://www.youtube.com/embed/QqvzqQzZIlA"
              title="受講生実績対談"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{position:'absolute', top:0, left:0, width:'100%', height:'100%', border:'none'}}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
