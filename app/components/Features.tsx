export default function Features() {
  const items = [
    { icon:'📅', title:'半年間毎週Zoomで継続サポート', desc:'単発の講義ではなく、半年間毎週Zoomで継続して学びを深めていきます。その場限りではなく、理解を積み上げていける環境です。' },
    { icon:'📚', title:'全15回カリキュラム＋全15回スキルアップ会', desc:'学ぶだけで終わらず、確認・整理・実践の機会までセットになっています。合計30回のZoom機会で、学びが定着しやすくなります。' },
    { icon:'🎬', title:'参加後の講座アーカイブ全配布', desc:'リアルタイム参加が難しい場合でも復習できます。一度聞いて終わりではなく、何度も見返しながら理解を深められます。' },
    { icon:'✏️', title:'いつでも質問・添削受付', desc:'講義中だけでなく、実践の中で出てきた疑問にも対応。つまずきをそのままにせず、前に進みやすい環境です。' },
    { icon:'🎙️', title:'朝・夜ボイスチャット会', desc:'講座生同士で学びを共有し、相場観を話し合える環境があります。一人で抱え込みにくく、継続しやすくなります。' },
    { icon:'📣', title:'分析を発信できるアウトプット環境', desc:'学んだことを自分の言葉で整理し発信することで理解が深まります。インプットだけでなく、アウトプットを通して実力に変えていけます。' },
    { icon:'🤝', title:'定期オフ会開催', desc:'オンラインだけでなく、リアルで交流できる機会も用意しています。同じ方向を向く仲間とのつながりが、学びの継続力を高めます。' },
  ]
  return (
    <section className="py-24 md:py-32 bg-[#111111]">
      <div className="section-inner">
        <div className="eyebrow">Features</div>
        <h2 className="h2 mb-12">講座の<span className="gold-gradient">7つの特徴</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(item => (
            <div key={item.title} className="card-base flex gap-5">
              <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <h3 className="h3 mb-2 text-[17px]">{item.title}</h3>
                <p className="body-base text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
