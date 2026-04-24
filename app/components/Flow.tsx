export default function Flow() {
  const steps = [
    { num:'01', title:'公式LINEに登録', desc:'ボタンから公式LINEへアクセスしてください' },
    { num:'02', title:'個別面談を申込む', desc:'LINEにて個別面談のご希望をメッセージください' },
    { num:'03', title:'参加確定', desc:'面談後、参加確定の方へ振込先を個別にご案内します' },
    { num:'04', title:'講座スタート', desc:'入金確認後、講座へのご参加が確定します' },
  ]
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">How to Apply</div>
        <h2 className="h2 mb-12"><span className="gold-gradient">申込みの流れ</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {steps.map(s => (
            <div key={s.num} className="card-base text-center">
              <p className="step-num mb-3">{s.num}</p>
              <h3 className="h3 text-[15px] mb-2">{s.title}</h3>
              <p className="body-base text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
