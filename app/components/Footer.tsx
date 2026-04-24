export default function Footer() {
  return (
    <footer className="bg-[#0c0c0c] border-t border-[rgba(255,255,255,0.06)] py-8">
      <div className="section-inner flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-serif font-bold text-[14px] text-[#e0c06a]">ルークトレード講座</p>
          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#5c5650]">Luke Trade Academy</p>
        </div>
        <p className="font-mono text-[10px] text-[#5c5650] tracking-wider">
          © 2025 Luke Trade Academy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
