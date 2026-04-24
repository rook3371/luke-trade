'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0c0c0cf0] backdrop-blur-md border-b border-[rgba(201,168,76,0.15)]' : ''
    }`}>
      <div className="w-full max-w-content mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between h-14 md:h-20 overflow-hidden">

        {/* ロゴ：whitespace-nowrap で折り返し防止 */}
        <div className="flex-shrink-0 min-w-0">
          <p className="font-serif font-bold text-[13px] md:text-[15px] text-[#e0c06a] whitespace-nowrap leading-tight tracking-wide">
            ルークトレード講座
          </p>
          <p className="font-mono text-[8px] md:text-[9px] tracking-[0.18em] uppercase text-[#5c5650] whitespace-nowrap hidden sm:block">
            Luke Trade Academy
          </p>
        </div>

        {/* PC のみ CTA ボタン表示 */}
        <a
          href="https://lin.ee/pHP0GSG"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta !text-sm !px-5 !py-2.5 flex-shrink-0 hidden md:inline-block"
        >
          個別面談に申し込む
        </a>

      </div>
    </nav>
  )
}
